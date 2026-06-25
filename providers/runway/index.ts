import { createMockProviderPlugin } from "@/providers/shared";

export const runwayProviderPlugin = createMockProviderPlugin({
  id: "runway",
  name: "Runway",
  description: "Provider plugin for generative video workflows.",
  capabilities: ["video", "image"],
});
