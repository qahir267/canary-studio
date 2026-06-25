import { createMockProviderPlugin } from "@/providers/shared";

export const lumaProviderPlugin = createMockProviderPlugin({
  id: "luma",
  name: "Luma",
  description: "Provider plugin for image and video rendering through the execution engine.",
  capabilities: ["image", "video"],
});
