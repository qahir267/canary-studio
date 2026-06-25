import { createMockProviderPlugin } from "@/providers/shared";

export const klingProviderPlugin = createMockProviderPlugin({
  id: "kling",
  name: "Kling",
  description: "Provider plugin for motion and video generation flows.",
  capabilities: ["video"],
});
