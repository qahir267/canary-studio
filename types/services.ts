import type { PluginManifest } from "@/types/plugin";

export type ProviderCapabilityType =
  | "image"
  | "video"
  | "audio"
  | "reasoning"
  | "realtime"
  | "workflow"
  | "agent"
  | "code";

export type ProviderRequest = {
  taskType: ProviderCapabilityType;
  prompt?: string;
  input?: unknown;
  options?: Record<string, unknown>;
  context?: Record<string, unknown>;
};

export type ProviderResponse = {
  providerId: string;
  capability: ProviderCapabilityType;
  output: unknown;
  logs: string[];
  meta?: Record<string, unknown>;
};

export type ProviderInvocationContext = {
  emit: (event: string, payload: unknown) => void;
  enqueueTask: (type: string, payload: unknown) => Promise<string>;
  getState: () => unknown;
};

export type ProviderCapabilityDefinition = {
  type: ProviderCapabilityType;
  label: string;
  handler: (request: ProviderRequest, context: ProviderInvocationContext) => Promise<ProviderResponse>;
};

export type ProviderManifest = PluginManifest & {
  kind: "provider";
  capabilities: ProviderCapabilityDefinition[];
};

export type ProviderSummary = {
  id: string;
  name: string;
  status: PluginManifest["status"];
  capabilities: ProviderCapabilityType[];
  version: string;
  description: string;
};

export type ProviderPlugin = {
  manifest: ProviderManifest;
  setup?: (context: ProviderInvocationContext) => void | Promise<void>;
  getSummary: () => ProviderSummary;
};

export type AIProviderDefinition = ProviderSummary;
