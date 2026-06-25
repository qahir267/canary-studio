import { createProviderPlugin } from "@/services/platform/provider-sdk";
import type { ProviderCapabilityType, ProviderManifest, ProviderRequest } from "@/types/services";

type MockProviderOptions = {
  id: string;
  name: string;
  description: string;
  version?: string;
  capabilities: ProviderCapabilityType[];
};

function createMockOutput(providerName: string, capability: ProviderCapabilityType, request: ProviderRequest) {
  return {
    provider: providerName,
    capability,
    prompt: request.prompt ?? "No prompt provided",
    summary: `${providerName} handled a mock ${capability} request through the Provider SDK`,
  };
}

export function createMockProviderPlugin({
  id,
  name,
  description,
  version = "0.1.0",
  capabilities,
}: MockProviderOptions) {
  const manifest: ProviderManifest = {
    id,
    kind: "provider",
    name,
    version,
    status: "planned",
    description,
    commands: [
      {
        id: `${id}.inspect`,
        title: `Inspect ${name}`,
        description: `Review ${name} provider capabilities and metadata`,
      },
    ],
    backgroundJobs: [
      {
        id: `${id}.heartbeat`,
        title: `${name} health heartbeat`,
      },
    ],
    capabilities: capabilities.map((capability) => ({
      type: capability,
      label: `${name} ${capability}`,
      handler: async (request) => ({
        providerId: id,
        capability,
        output: createMockOutput(name, capability, request),
        logs: [`${name} mock plugin executed via SDK`, `Capability: ${capability}`],
        meta: {
          provider: id,
          mode: "mock",
        },
      }),
    })),
  };

  return createProviderPlugin({ manifest });
}
