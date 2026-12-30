/// <reference no-default-lib="true"/>
/// <reference path="include/generated/PluginSecurity.d.ts" />

declare const plugin: Plugin;

declare function settings(): GlobalSettings;

declare function DebuggerManager(): DebuggerManager;

interface GlobalSettings extends GenericSettings {
	DebugSettings: DebugSettings;
	GameSettings: GameSettings;
	LuaSettings: LuaSettings;
	NetworkSettings: NetworkSettings;
	PhysicsSettings: PhysicsSettings;
	RenderSettings: RenderSettings;
	Studio: Studio;
}

// Selection is only generated for PluginSecurity, so its None-security event is omitted.
interface Selection {
	/**
	 * Fires when the objects selected in Roblox Studio change.
	 *
	 * [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Selection#SelectionChanged)
	 */
	readonly SelectionChanged: RBXScriptSignal<() => void>;
}
