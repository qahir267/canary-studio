import type { PluginManifest } from "@/types/plugin";

export type StudioPlugin = {
  manifest: PluginManifest;
};

export function createStudioPlugin<TPlugin extends StudioPlugin>(plugin: TPlugin) {
  return plugin;
}
