import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import type { editor } from 'monaco-editor';
self.MonacoEnvironment = { getWorker: () => new EditorWorker() };
loader.config({ monaco });
monaco.editor.defineTheme('real-dark', {base:'vs-dark', inherit:true, rules:[{token:'comment', foreground:'667565',fontStyle:'italic'},{token:'keyword',foreground:'89BDE0'},{token:'string',foreground:'CEB88A'},{token:'number',foreground:'B5CEA8'}],colors:{'editor.background':'#101112','editor.foreground':'#BDD6E4','editorLineNumber.foreground':'#56595F','editorLineNumber.activeForeground':'#CCD0D5','editor.lineHighlightBackground':'#16181B','editor.selectionBackground':'#303D50','editorCursor.foreground':'#CBD0D8','editorIndentGuide.background1':'#252729','editorWidget.background':'#191B1E'}});
export default function RealEditor({code,onChange,onReady,readOnly,fontSize,minimap,wrap,lineNumbers}:{code:string;onChange:(v:string)=>void;onReady:(e:editor.IStandaloneCodeEditor)=>void;readOnly:boolean;fontSize:number;minimap:boolean;wrap:boolean;lineNumbers:boolean}) {
 return <Editor height="100%" language="lua" theme="real-dark" value={code} onChange={v=>onChange(v??'')} onMount={onReady} loading={<div className="editor-loading">Opening your workspace…</div>} options={{fontSize,fontFamily:'"JetBrains Mono", Consolas, monospace',lineHeight:25,padding:{top:22},minimap:{enabled:minimap,scale:1,maxColumn:90},wordWrap:wrap?'on':'off',lineNumbers:lineNumbers?'on':'off',readOnly,contextmenu:false,scrollBeyondLastLine:false,smoothScrolling:true,cursorSmoothCaretAnimation:'on',cursorBlinking:'smooth',renderLineHighlight:'line',automaticLayout:true,overviewRulerBorder:false,hideCursorInOverviewRuler:true,scrollbar:{verticalScrollbarSize:7,horizontalScrollbarSize:7},tabSize:4,bracketPairColorization:{enabled:true}}}/>;
}
