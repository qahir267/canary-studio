export type NavTab = {
  id: string;
  label: string;
  href: string;
  active?: boolean;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type GalleryCard = {
  title: string;
  subtitle: string;
  accentClassName: string;
  imageClassName: string;
};

export type HistoryItem = {
  title: string;
  time: string;
  status: string;
};

export type ExploreStyle = {
  title: string;
  description: string;
  gradientClassName: string;
};

export type PromptSuggestion = string;

export type PromptOption = {
  label: string;
  value: string;
};

export type PromptComposerState = {
  prompt: string;
  aspectRatio: string;
  quality: string;
  style: string;
};
