import { elevenProviderPlugin } from "@/providers/eleven";
import { googleAIProviderPlugin } from "@/providers/google";
import { klingProviderPlugin } from "@/providers/kling";
import { lumaProviderPlugin } from "@/providers/luma";
import { openAIProviderPlugin } from "@/providers/openai";
import { runwayProviderPlugin } from "@/providers/runway";

export const installedProviderPlugins = [
  openAIProviderPlugin,
  googleAIProviderPlugin,
  klingProviderPlugin,
  lumaProviderPlugin,
  runwayProviderPlugin,
  elevenProviderPlugin,
];
