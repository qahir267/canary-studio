export type StudioIconKey =
  | "dashboard"
  | "chat"
  | "images"
  | "video"
  | "music"
  | "audio"
  | "code"
  | "agents"
  | "workflows"
  | "projects"
  | "assets"
  | "marketplace"
  | "settings"
  | "spark"
  | "theme"
  | "search";

export type StudioRoute = {
  id: string;
  label: string;
  href: string;
  icon: StudioIconKey;
  group: "create" | "build" | "manage";
  description: string;
  shortcut?: string;
};

export type CommandAction = {
  id: string;
  label: string;
  description: string;
  group: string;
  shortcut?: string;
};
