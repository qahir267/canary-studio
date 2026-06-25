import type { PluginBackgroundJobDefinition, PluginManifest } from "@/types/plugin";
import type { ProviderCapabilityType, ProviderPlugin, ProviderRequest, ProviderResponse } from "@/types/services";

export type PlatformEventMap = {
  "plugin:registered": { pluginId: string; kind: PluginManifest["kind"] };
  "provider:invoked": { providerId: string; capability: ProviderCapabilityType; request: ProviderRequest };
  "provider:completed": { providerId: string; capability: ProviderCapabilityType; response: ProviderResponse };
  "provider:failed": { providerId: string; capability: ProviderCapabilityType; error: string };
  "task:queued": { taskId: string; type: string };
  "task:started": { taskId: string; type: string };
  "task:completed": { taskId: string; type: string };
  "task:failed": { taskId: string; type: string; error: string };
  "job:registered": { jobId: string; definition: PluginBackgroundJobDefinition };
  "job:triggered": { jobId: string };
};

export type PlatformState = {
  plugins: Record<string, PluginManifest>;
  providers: Record<string, ReturnType<ProviderPlugin["getSummary"]>>;
  tasks: Record<
    string,
    {
      id: string;
      type: string;
      status: "queued" | "running" | "completed" | "cancelled" | "failed" | "retry";
      providerId?: string;
      capability?: ProviderCapabilityType;
      error?: string;
    }
  >;
};
