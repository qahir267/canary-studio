import { createMockProviderPlugin } from "@/providers/shared";

export const elevenProviderPlugin = createMockProviderPlugin({
  id: "eleven",
  name: "Eleven",
  description: "Provider plugin for voice, audio, and realtime speech systems.",
  capabilities: ["audio", "realtime"],
});
