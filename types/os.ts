export type QuickAction = {
  id: string;
  title: string;
  description: string;
  shortcut: string;
  accent: "lime" | "blue" | "magenta" | "orange";
};

export type RecentProject = {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  collaborators: number;
};

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  tone: "info" | "success" | "warning";
};

export type ActivityItem = {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
};

export type TrendingModel = {
  id: string;
  name: string;
  provider: string;
  type: string;
  trend: string;
};

export type WorkflowItem = {
  id: string;
  name: string;
  category: string;
  steps: number;
  lastRun: string;
};

export type StatMetric = {
  label: string;
  value: string;
  change: string;
};

export type GPUCluster = {
  id: string;
  name: string;
  usage: number;
  load: string;
};

export type CreditLedger = {
  plan: string;
  remaining: string;
  rollover: string;
  burnRate: string;
};

export type GenericStudioSection = {
  id: string;
  title: string;
  body: string;
  meta: string;
};
