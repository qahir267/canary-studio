import type { ComponentType } from "react";
import type { StudioIconKey } from "@/types/navigation";
import {
  AudioLines,
  Blocks,
  Bot,
  Box,
  Code2,
  Compass,
  Film,
  GalleryVerticalEnd,
  LayoutGrid,
  MessageSquareMore,
  Music4,
  PanelsTopLeft,
  Settings2,
  Sparkles,
  Wand2,
} from "lucide-react";

type StudioIconProps = {
  icon: StudioIconKey;
  className?: string;
};

const iconMap = {
  dashboard: LayoutGrid,
  chat: MessageSquareMore,
  images: GalleryVerticalEnd,
  video: Film,
  music: Music4,
  audio: AudioLines,
  code: Code2,
  agents: Bot,
  workflows: Sparkles,
  projects: Compass,
  assets: Box,
  marketplace: Wand2,
  settings: Settings2,
  spark: Sparkles,
  theme: PanelsTopLeft,
  search: Blocks,
} satisfies Record<StudioIconKey, ComponentType<{ className?: string }>>;

export function StudioIcon({ icon, className }: StudioIconProps) {
  const Icon = iconMap[icon];
  return <Icon className={className} />;
}
