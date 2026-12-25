import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { formatLua } from '@/lib/editor-actions';
import type { editor } from 'monaco-editor';
self.MonacoEnvironment = { getWorker: () => new Worker(new URL('./real-editor.worker.ts', import.meta.url), { type: 'module' }) };
loader.config({ monaco });
monaco.languages.registerDocumentFormattingEditProvider('lua', {
 provideDocumentFormattingEdits: model => [{ range: model.getFullModelRange(), text: formatLua(model.getValue()) }],
});
function declarations(model: editor.ITextModel) {
 const found: { name: string; line: number; column: number; kind: number }[] = [];
 model.getLinesContent().forEach((text, index) => {
  const match = /(?:local\s+(?:function\s+)?|function\s+)([A-Za-z_][A-Za-z0-9_]*)/.exec(text);
  const name = match?.[1];
  if (name) found.push({ name, line: index + 1, column: text.indexOf(name) + 1, kind: text.includes('function') ? monaco.languages.SymbolKind.Function : monaco.languages.SymbolKind.Variable });
 });
 return found;
}
monaco.languages.registerDocumentSymbolProvider('lua', {
 provideDocumentSymbols: model => declarations(model).map(item => ({ name: item.name, detail: 'Document symbol', kind: item.kind, tags: [], range: new monaco.Range(item.line, 1, item.line, model.getLineMaxColumn(item.line)), selectionRange: new monaco.Range(item.line, item.column, item.line, item.column + item.name.length) })),
});
monaco.languages.registerDefinitionProvider('lua', {
 provideDefinition: (model, position) => {
  const word = model.getWordAtPosition(position)?.word;
  const target = declarations(model).find(item => item.name === word);
  return target ? { uri: model.uri, range: new monaco.Range(target.line, target.column, target.line, target.column + target.name.length) } : null;
 },
});
monaco.languages.registerReferenceProvider('lua', {
 provideReferences: (model, position) => {
  const word = model.getWordAtPosition(position)?.word;
  return word ? model.findMatches(word, false, false, true, null, false).map(match => ({ uri: model.uri, range: match.range })) : [];
 },
});

monaco.editor.defineTheme('real-dark', {base:'vs-dark', inherit:true, rules:[{token:'comment', foreground:'667565',fontStyle:'italic'},{token:'keyword',foreground:'89BDE0'},{token:'string',foreground:'CEB88A'},{token:'number',foreground:'B5CEA8'}],colors:{'editor.background':'#101112','editor.foreground':'#BDD6E4','editorLineNumber.foreground':'#56595F','editorLineNumber.activeForeground':'#CCD0D5','editor.lineHighlightBackground':'#16181B','editor.selectionBackground':'#303D50','editorCursor.foreground':'#CBD0D8','editorIndentGuide.background1':'#252729','editorWidget.background':'#191B1E'}});
export default function RealEditor({code,onChange,onReady,readOnly,fontSize,minimap,wrap,lineNumbers}:{code:string;onChange:(v:string)=>void;onReady:(e:editor.IStandaloneCodeEditor)=>void;readOnly:boolean;fontSize:number;minimap:boolean;wrap:boolean;lineNumbers:boolean}) {
 return <Editor height="100%" language="lua" theme="real-dark" value={code} onChange={v=>onChange(v??'')} onMount={onReady} loading={<div className="editor-loading">Opening your workspace…</div>} options={{editContext:false,fontSize,fontFamily:'"JetBrains Mono", Consolas, monospace',lineHeight:25,padding:{top:22},minimap:{enabled:minimap,scale:1,maxColumn:90},wordWrap:wrap?'on':'off',lineNumbers:lineNumbers?'on':'off',readOnly,contextmenu:false,scrollBeyondLastLine:false,smoothScrolling:true,cursorSmoothCaretAnimation:'on',cursorBlinking:'smooth',renderLineHighlight:'line',automaticLayout:true,overviewRulerBorder:false,hideCursorInOverviewRuler:true,scrollbar:{verticalScrollbarSize:7,horizontalScrollbarSize:7},tabSize:4,bracketPairColorization:{enabled:true}}}/>;
}
