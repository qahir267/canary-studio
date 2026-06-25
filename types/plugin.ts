export type PluginKind = "provider" | "extension";

export type PluginStatus = "planned" | "ready" | "disabled";

export type PluginCommand = {
  id: string;
  title: string;
  description: string;
};

export type PluginBackgroundJobDefinition = {
  id: string;
  title: string;
  intervalMs?: number;
};

export type PluginManifest = {
  id: string;
  kind: PluginKind;
  name: string;
  version: string;
  status: PluginStatus;
  description: string;
  commands?: PluginCommand[];
  backgroundJobs?: PluginBackgroundJobDefinition[];
};
