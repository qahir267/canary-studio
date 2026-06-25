import type { PluginManifest } from "@/types/plugin";
import type { ProviderCapabilityType, ProviderPlugin } from "@/types/services";

export class PluginRegistry {
  private plugins = new Map<string, PluginManifest>();
  private providers = new Map<string, ProviderPlugin>();

  registerProvider(provider: ProviderPlugin) {
    this.plugins.set(provider.manifest.id, provider.manifest);
    this.providers.set(provider.manifest.id, provider);
  }

  registerProviders(providers: ProviderPlugin[]) {
    for (const provider of providers) {
      this.registerProvider(provider);
    }
  }

  listPlugins() {
    return [...this.plugins.values()];
  }

  listProviders() {
    return [...this.providers.values()].map((provider) => provider.getSummary());
  }

  getProvider(providerId: string) {
    return this.providers.get(providerId) ?? null;
  }

  findProvidersByCapability(capability: ProviderCapabilityType) {
    return [...this.providers.values()].filter((provider) =>
      provider.manifest.capabilities.some((entry) => entry.type === capability),
    );
  }
}
