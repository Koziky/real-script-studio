import { describe, expect, it } from 'vitest';
import { formatLua, renameLuaSymbol } from '@/lib/editor-actions';
describe('editor actions', () => {
  it('formats nested Lua blocks without changing strings', () => {
    expect(formatLua('local function test()\nif ready then\nprint("end")\nelse\nprint("ok")\nend\nend')).toBe('local function test()\n    if ready then\n        print("end")\n    else\n        print("ok")\n    end\nend');
  });
  it('renames whole symbols only', () => {
    expect(renameLuaSymbol('local player = players.player', 'player', 'character')).toBe('local character = players.character');
  });
  it('rejects invalid replacement symbols', () => {
    expect(renameLuaSymbol('local player = 1', 'player', 'bad name')).toBe('local player = 1');
  });
});
