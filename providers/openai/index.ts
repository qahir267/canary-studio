import { createMockProviderPlugin } from "@/providers/shared";

export const openAIProviderPlugin = createMockProviderPlugin({
  id: "openai",
  name: "OpenAI",
  description: "Provider plugin for OpenAI capabilities routed through the Canary Provider SDK.",
  capabilities: ["image", "reasoning", "realtime", "agent", "code"],
});
