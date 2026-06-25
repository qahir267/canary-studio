import type {
  ExploreStyle,
  GalleryCard,
  HeroStat,
  HistoryItem,
  PromptSuggestion,
} from "@/types/dashboard";

export const heroStats: HeroStat[] = [
  { label: "Models Live", value: "18" },
  { label: "Daily Renders", value: "24K" },
  { label: "Avg. Delivery", value: "9 sec" },
];

export const galleryCards: GalleryCard[] = [
  {
    title: "Neural Bloom",
    subtitle: "Editorial campaign",
    accentClassName: "from-lime/50 via-lime/10 to-transparent",
    imageClassName: "from-[#ddff86] via-[#68a81e] to-[#101112]",
  },
  {
    title: "Signal Drift",
    subtitle: "Cyber motion frame",
    accentClassName: "from-fuchsia-500/50 via-fuchsia-500/10 to-transparent",
    imageClassName: "from-[#ff4bc1] via-[#6b1a59] to-[#101112]",
  },
  {
    title: "Void Atelier",
    subtitle: "Luxury interior set",
    accentClassName: "from-cyan-400/40 via-cyan-400/10 to-transparent",
    imageClassName: "from-[#8cf3ff] via-[#1d5460] to-[#0a0a0b]",
  },
];

export const historyItems: HistoryItem[] = [
  { title: "Chrome orchid portrait", time: "2m ago", status: "Queued" },
  { title: "Futurist kitchen render", time: "18m ago", status: "Delivered" },
  { title: "Soul engine trailer frame", time: "43m ago", status: "Refining" },
];

export const exploreStyles: ExploreStyle[] = [
  {
    title: "Realistic",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-white/10 via-white/5 to-transparent",
  },
  {
    title: "Cinematic",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-lime/16 via-lime/5 to-transparent",
  },
  {
    title: "Anime",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-fuchsia-500/16 via-fuchsia-500/5 to-transparent",
  },
  {
    title: "Cyberpunk",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-cyan-400/14 via-cyan-400/5 to-transparent",
  },
  {
    title: "Product",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-orange-400/14 via-orange-400/5 to-transparent",
  },
  {
    title: "Interior",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-emerald-400/14 via-emerald-400/5 to-transparent",
  },
  {
    title: "Portrait",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-pink-400/14 via-pink-400/5 to-transparent",
  },
  {
    title: "Concept Art",
    description: "Preset scene energy with adaptable detail control.",
    gradientClassName: "from-violet-400/14 via-violet-400/5 to-transparent",
  },
];

export const promptSuggestions: PromptSuggestion[] = [
  "High-fashion portrait in electric rain, dramatic rim light, medium format realism",
  "Concept art for a brutalist observatory floating above a neon forest at dusk",
  "Glossy product film still, lime volumetric glow, premium packaging, macro detail",
];
