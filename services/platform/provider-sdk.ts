import { createStudioPlugin } from "@/services/platform/plugin-sdk";
import type { ProviderManifest, ProviderPlugin } from "@/types/services";

export function createProviderPlugin(plugin: {
  manifest: ProviderManifest;
  setup?: ProviderPlugin["setup"];
}): ProviderPlugin {
  return createStudioPlugin({
    manifest: plugin.manifest,
    setup: plugin.setup,
    getSummary: () => ({
      id: plugin.manifest.id,
      name: plugin.manifest.name,
      status: plugin.manifest.status,
      capabilities: plugin.manifest.capabilities.map((capability) => capability.type),
      version: plugin.manifest.version,
      description: plugin.manifest.description,
    }),
  });
}
