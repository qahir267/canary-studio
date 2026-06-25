import type { PromptOption } from "@/types/dashboard";

export const aspectRatioOptions: PromptOption[] = [
  { label: "16:9 Cinematic", value: "16:9" },
  { label: "1:1 Square", value: "1:1" },
  { label: "9:16 Vertical", value: "9:16" },
];

export const qualityOptions: PromptOption[] = [
  { label: "Ultra Quality", value: "ultra" },
  { label: "Balanced", value: "balanced" },
  { label: "Fast Draft", value: "draft" },
];

export const styleOptions: PromptOption[] = [
  { label: "Future Gloss", value: "future-gloss" },
  { label: "Hyper Real", value: "hyper-real" },
  { label: "Soft Atmosphere", value: "soft-atmosphere" },
];
