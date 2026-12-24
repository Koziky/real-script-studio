import { describe, it, expect } from 'vitest';
import { newTab, closeTab, updateCode, orderedTabs } from '@/lib/workspace';
import { defaultSettings } from '@/components/real-settings';
describe('workspace rules',()=>{it('read-only prevents edits',()=>{const t={...newTab('a'),readOnly:true};expect(updateCode(t,'changed').code).toBe(t.code)});it('closing preserves pinned tabs',()=>{const t={...newTab('a'),pinned:true};expect(closeTab([t],'a')).toEqual([t])});it('pin moves tabs before unpinned tabs',()=>{const a=newTab('a');const b={...newTab('b'),pinned:true};expect(orderedTabs([a,b]).map(t=>t.id)).toEqual(['b','a'])});it('minimap and line numbers enabled by default',()=>{expect(defaultSettings.minimap).toBe(true);expect(defaultSettings.lineNumbers).toBe(true)})});
