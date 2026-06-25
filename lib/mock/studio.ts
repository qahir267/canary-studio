import type {
  ActivityItem,
  CreditLedger,
  GPUCluster,
  GenericStudioSection,
  NotificationItem,
  QuickAction,
  RecentProject,
  StatMetric,
  TrendingModel,
  WorkflowItem,
} from "@/types/os";

export const quickActions: QuickAction[] = [
  {
    id: "new-chat",
    title: "New chat room",
    description: "Start a multi-model working session with memory and tools.",
    shortcut: "C",
    accent: "lime",
  },
  {
    id: "new-image-run",
    title: "Image generation",
    description: "Open prompt composer with premium style presets and references.",
    shortcut: "I",
    accent: "magenta",
  },
  {
    id: "spin-agent",
    title: "Spin up agent",
    description: "Create a production agent with goals, tasks, and approvals.",
    shortcut: "A",
    accent: "blue",
  },
  {
    id: "workflow-draft",
    title: "Draft workflow",
    description: "Prototype a reusable pipeline with triggers and handoffs.",
    shortcut: "W",
    accent: "orange",
  },
];

export const recentProjects: RecentProject[] = [
  {
    id: "atlas",
    name: "Atlas Campaign OS",
    category: "Creative ops",
    updatedAt: "4 minutes ago",
    collaborators: 8,
  },
  {
    id: "foundry",
    name: "Foundry Motion System",
    category: "Video pipeline",
    updatedAt: "18 minutes ago",
    collaborators: 5,
  },
  {
    id: "aurora",
    name: "Aurora Voice Stack",
    category: "Audio product",
    updatedAt: "42 minutes ago",
    collaborators: 3,
  },
];

export const gpuClusters: GPUCluster[] = [
  { id: "a100-east", name: "A100 East", usage: 78, load: "Healthy" },
  { id: "h100-central", name: "H100 Central", usage: 54, load: "Balanced" },
  { id: "veo-lab", name: "Veo Lab", usage: 89, load: "High" },
];

export const creditsLedger: CreditLedger = {
  plan: "Enterprise Studio",
  remaining: "182,400 credits",
  rollover: "27,000 rollover credits",
  burnRate: "6.2K / day",
};

export const notifications: NotificationItem[] = [
  {
    id: "render-ready",
    title: "Render review ready",
    description: "Scene pack 12 finished on the cinematic queue.",
    time: "Now",
    tone: "success",
  },
  {
    id: "provider-window",
    title: "Provider maintenance window",
    description: "Mock notice for Runway transit region at 03:00 UTC.",
    time: "12m",
    tone: "warning",
  },
  {
    id: "agent-memory",
    title: "Agent memory snapshot",
    description: "Autonomous research agent checkpointed its knowledge base.",
    time: "1h",
    tone: "info",
  },
];

export const activityFeed: ActivityItem[] = [
  { id: "1", actor: "Mina", action: "published", target: "Storyboard workflow", time: "8m ago" },
  { id: "2", actor: "Ravi", action: "forked", target: "Canary image preset", time: "19m ago" },
  { id: "3", actor: "Nova agent", action: "completed", target: "Vendor benchmark brief", time: "44m ago" },
  { id: "4", actor: "Kei", action: "archived", target: "Legacy prompt collection", time: "1h ago" },
];

export const trendingModels: TrendingModel[] = [
  { id: "1", name: "GPT-Image Pro", provider: "OpenAI", type: "Image", trend: "+18%" },
  { id: "2", name: "Veo Studio", provider: "Google AI", type: "Video", trend: "+14%" },
  { id: "3", name: "Dream Machine", provider: "Luma", type: "Video", trend: "+9%" },
  { id: "4", name: "Voice Fabric", provider: "Eleven", type: "Audio", trend: "+11%" },
];

export const favoriteWorkflows: WorkflowItem[] = [
  { id: "1", name: "Campaign Launch Loop", category: "Marketing", steps: 9, lastRun: "2h ago" },
  { id: "2", name: "Prompt to Motion", category: "Video", steps: 6, lastRun: "Yesterday" },
  { id: "3", name: "Research to Deck", category: "Ops", steps: 12, lastRun: "2 days ago" },
];

export const dashboardMetrics: StatMetric[] = [
  { label: "Output Velocity", value: "128 / day", change: "+12.4%" },
  { label: "Agent Success", value: "96.1%", change: "+3.2%" },
  { label: "Median Latency", value: "7.2 sec", change: "-0.8 sec" },
];

export const genericPageSections: Record<string, GenericStudioSection[]> = {
  chat: [
    {
      id: "multimodel",
      title: "Multi-model rooms",
      body: "Compose reasoning, retrieval, and generation in one conversation surface with shared context.",
      meta: "8 active rooms",
    },
    {
      id: "context",
      title: "Context layering",
      body: "Attach briefs, references, assets, and system memory as modular context packs.",
      meta: "24 packs indexed",
    },
    {
      id: "handoffs",
      title: "Agent handoffs",
      body: "Promote a conversation into an autonomous task with approvals and checkpoints.",
      meta: "3 in queue",
    },
  ],
  video: [
    {
      id: "timeline",
      title: "Timeline presets",
      body: "Move from prompt to shot list with reusable camera, pacing, and transition bundles.",
      meta: "14 presets",
    },
    {
      id: "boards",
      title: "Scene boards",
      body: "Group generations by sequence, treatment, or campaign objective.",
      meta: "5 boards live",
    },
    {
      id: "qc",
      title: "Review passes",
      body: "Mock review queues for continuity, brand consistency, and export readiness.",
      meta: "2 pending",
    },
  ],
  music: [
    {
      id: "themes",
      title: "Theme palettes",
      body: "Build recurring musical identities for product lines, shows, or brand campaigns.",
      meta: "11 palettes",
    },
    {
      id: "stems",
      title: "Stem routing",
      body: "Track structure, energy, and instrument groups without leaving the studio shell.",
      meta: "40 stems",
    },
    {
      id: "versions",
      title: "Versioning",
      body: "Keep alternate edits organized across length, language, and mood variants.",
      meta: "28 variants",
    },
  ],
  audio: [
    {
      id: "voice",
      title: "Voice surfaces",
      body: "Mock voice libraries, dialogue takes, and speech cleanup flows for production teams.",
      meta: "36 voices",
    },
    {
      id: "cleanup",
      title: "Audio repair",
      body: "Prepare restoration chains for cleanup, leveling, and mastering review.",
      meta: "4 chains",
    },
    {
      id: "delivery",
      title: "Delivery packs",
      body: "Create destination-specific exports for podcasts, ads, and product walkthroughs.",
      meta: "7 destinations",
    },
  ],
  code: [
    {
      id: "sandboxes",
      title: "Execution sandboxes",
      body: "Provision isolated code workspaces for agents, copilots, and staging automation.",
      meta: "12 sandboxes",
    },
    {
      id: "repos",
      title: "Repository mapping",
      body: "Connect project plans to code surfaces, review queues, and deployment checklists.",
      meta: "9 repos",
    },
    {
      id: "deploy",
      title: "Ship gates",
      body: "Model release gates for lint, tests, approvals, and post-deploy monitors.",
      meta: "3 pipelines",
    },
  ],
  agents: [
    {
      id: "roles",
      title: "Specialist agents",
      body: "Configure research, coding, content, and QA specialists as reusable teammates.",
      meta: "16 roles",
    },
    {
      id: "memory",
      title: "Memory layers",
      body: "Store structured memory, preferences, and task context in modular compartments.",
      meta: "5 layers",
    },
    {
      id: "approvals",
      title: "Approval chains",
      body: "Define safe automation boundaries before any external side effects happen.",
      meta: "4 chains",
    },
  ],
  workflows: [
    {
      id: "composer",
      title: "Workflow composer",
      body: "Assemble prompts, transforms, reviews, and exports into reusable orchestrations.",
      meta: "22 flows",
    },
    {
      id: "triggers",
      title: "Trigger layer",
      body: "Model manual, timed, and event-based starts with policy-aware routing.",
      meta: "10 triggers",
    },
    {
      id: "observability",
      title: "Observability",
      body: "Track queue depth, step failures, and credit consumption per workflow.",
      meta: "99.2% health",
    },
  ],
  projects: [
    {
      id: "spaces",
      title: "Project spaces",
      body: "Group generations, conversations, and workflows under unified project memory.",
      meta: "27 active",
    },
    {
      id: "reviews",
      title: "Review boards",
      body: "Organize deliverables by milestone, stakeholder, and approval state.",
      meta: "6 boards",
    },
    {
      id: "milestones",
      title: "Milestones",
      body: "Capture timelines, dependencies, and release readiness in one place.",
      meta: "13 tracked",
    },
  ],
  assets: [
    {
      id: "library",
      title: "Asset library",
      body: "Mock storage for image sets, audio tracks, motion exports, and docs.",
      meta: "4.2K assets",
    },
    {
      id: "versions",
      title: "Version history",
      body: "Preserve derivative chains and handoff history across every exported artifact.",
      meta: "268 versions",
    },
    {
      id: "delivery",
      title: "Delivery views",
      body: "Filter assets by campaign, owner, resolution, or final delivery status.",
      meta: "31 filters",
    },
  ],
  marketplace: [
    {
      id: "models",
      title: "Model catalog",
      body: "Surface premium models, packs, and templates with governance-ready metadata.",
      meta: "84 listings",
    },
    {
      id: "packs",
      title: "Creative packs",
      body: "Distribute branded prompt packs, workflow kits, and preset bundles.",
      meta: "19 bundles",
    },
    {
      id: "partners",
      title: "Partner network",
      body: "Prepare a lane for vendor templates, production services, and curated feeds.",
      meta: "11 partners",
    },
  ],
  settings: [
    {
      id: "workspace",
      title: "Workspace controls",
      body: "Manage profile, notifications, environment defaults, and org preferences.",
      meta: "Enterprise mode",
    },
    {
      id: "themes",
      title: "Themes and layout",
      body: "Switch visual systems and OS behavior without touching product logic.",
      meta: "3 themes",
    },
    {
      id: "security",
      title: "Policy and access",
      body: "Prepare scopes for model access, approvals, and future external services.",
      meta: "8 policies",
    },
  ],
};
