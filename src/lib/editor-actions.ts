/** Format indentation without changing strings or stripping Lua comments. */
export function formatLua(code: string): string {
  let depth = 0;
  return code.split('\n').map(line => {
    const text = line.trim();
    if (!text) return '';
    const syntax = text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""').replace(/--.*$/, '');
    if (/^(end\b|until\b|else\b|elseif\b|[}\]])/.test(syntax)) depth = Math.max(0, depth - 1);
    const formatted = '    '.repeat(depth) + text;
    if (/\b(then|do|repeat)\s*$/.test(syntax) || /\bfunction\b.*\)\s*$/.test(syntax) || /[{[]\s*$/.test(syntax) || /^else\b/.test(syntax)) depth++;
    return formatted;
  }).join('\n');
}
export function renameLuaSymbol(code: string, word: string, replacement: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(word) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(replacement)) return code;
  return code.replace(new RegExp('\\b' + word + '\\b', 'g'), replacement);
}
