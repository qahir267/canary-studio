import { createMockProviderPlugin } from "@/providers/shared";

export const googleAIProviderPlugin = createMockProviderPlugin({
  id: "google",
  name: "Google AI",
  description: "Provider plugin for Gemini, Veo, and Imagen-style capabilities through the SDK.",
  capabilities: ["image", "video", "reasoning", "workflow"],
});
