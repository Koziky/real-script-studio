export interface ScriptTab { id: string; name: string; code: string; pinned: boolean; readOnly: boolean; autoExecute: boolean; style: string; group: string; }
export const initialCode = `-- Welcome to Real
-- Your workspace. Your possibilities.

local Workspace = game:GetService("Workspace")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local player = Players.LocalPlayer

-- A little something to get you started.
local function welcome()
    print("Welcome to Real")
    print("Ready when you are.")
end

local function getCharacter()
    local character = player.Character
    if not character then
        character = player.CharacterAdded:Wait()
    end
    return character
end

-- Keep your scripts organized with tabs and groups.
local config = {
    enabled = true,
    name = "My workspace",
    version = "1.0.0",
}

if config.enabled then
    welcome()
end

-- Explore the editor
--   Ctrl + S     Save your script
--   Ctrl + F     Find in your script
--   F1           Open command palette
--   Right-click  Discover more actions

print("Let’s make something great.")
`;
export function newTab(id: string, name = 'Untitled.lua', code = 'print("Welcome to Real")\n'): ScriptTab { return { id, name, code, pinned:false, readOnly:false, autoExecute:false, style:'Default', group:'' }; }
export function updateCode(tab: ScriptTab, code: string): ScriptTab { return tab.readOnly ? tab : {...tab, code}; }
export function closeTab(tabs: ScriptTab[], id: string): ScriptTab[] { return tabs.filter(t=>t.id!==id || t.pinned); }
export function orderedTabs(tabs: ScriptTab[]): ScriptTab[] { return [...tabs].sort((a,b)=>Number(b.pinned)-Number(a.pinned)); }
