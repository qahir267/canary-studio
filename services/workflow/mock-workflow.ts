import type {
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowLogEntry,
  WorkflowNodeCreation,
  WorkflowNodeKind,
  WorkflowPort,
  WorkflowSetting,
  WorkflowSnapshot,
  WorkflowTemplate,
} from "@/types/workflow";

const createLogEntry = (message: string, level: WorkflowLogEntry["level"] = "info"): WorkflowLogEntry => ({
  id: crypto.randomUUID(),
  level,
  message,
  timestamp: "Just now",
});

function createSettings(...entries: Array<[string, string, string]>): WorkflowSetting[] {
  return entries.map(([id, label, value]) => ({ id, label, value }));
}

function createPorts(...entries: Array<[string, string, string]>): WorkflowPort[] {
  return entries.map(([id, label, type]) => ({ id, label, type }));
}

export const workflowTemplates: WorkflowTemplate[] = [
  {
    kind: "research",
    title: "Research",
    subtitle: "Collect references and structured findings",
    accentClassName: "from-cyan-400/25 via-cyan-400/8 to-transparent",
    inputs: createPorts(["brief", "Brief", "text"]),
    outputs: createPorts(["research-pack", "Research Pack", "json"]),
    settings: createSettings(
      ["depth", "Research Depth", "Deep"],
      ["sources", "Source Mode", "Curated"],
      ["tone", "Insight Style", "Strategic"],
    ),
  },
  {
    kind: "script",
    title: "Script Writer",
    subtitle: "Turn research into structured script beats",
    accentClassName: "from-lime/28 via-lime/8 to-transparent",
    inputs: createPorts(["research-pack", "Research Pack", "json"]),
    outputs: createPorts(["script", "Script", "markdown"]),
    settings: createSettings(
      ["format", "Format", "Narrative"],
      ["duration", "Target Duration", "45 sec"],
      ["voice", "Voice", "Bold"],
    ),
  },
  {
    kind: "storyboard",
    title: "Storyboard",
    subtitle: "Map scenes, transitions, and compositions",
    accentClassName: "from-fuchsia-500/24 via-fuchsia-500/8 to-transparent",
    inputs: createPorts(["script", "Script", "markdown"]),
    outputs: createPorts(["frames", "Frame Plan", "json"]),
    settings: createSettings(
      ["shots", "Shot Density", "8 scenes"],
      ["motion", "Camera Language", "Fluid"],
      ["brand", "Art Direction", "Premium"],
    ),
  },
  {
    kind: "image",
    title: "Image Generator",
    subtitle: "Generate keyframes and hero stills",
    accentClassName: "from-orange-400/24 via-orange-400/8 to-transparent",
    inputs: createPorts(["frames", "Frame Plan", "json"]),
    outputs: createPorts(["images", "Image Set", "images"]),
    settings: createSettings(
      ["style", "Style", "Cinematic"],
      ["ratio", "Aspect Ratio", "16:9"],
      ["quality", "Quality", "Ultra"],
    ),
  },
  {
    kind: "video",
    title: "Video Generator",
    subtitle: "Compose motion clips from selected frames",
    accentClassName: "from-violet-400/24 via-violet-400/8 to-transparent",
    inputs: createPorts(
      ["images", "Image Set", "images"],
      ["frames", "Frame Plan", "json"],
    ),
    outputs: createPorts(["video", "Video Cut", "video"]),
    settings: createSettings(
      ["motion", "Motion Style", "Elegant"],
      ["length", "Clip Length", "12 sec"],
      ["fps", "Frame Rate", "24 fps"],
    ),
  },
  {
    kind: "voice",
    title: "Voice Generator",
    subtitle: "Produce narration and vocal delivery",
    accentClassName: "from-sky-400/24 via-sky-400/8 to-transparent",
    inputs: createPorts(["script", "Script", "markdown"]),
    outputs: createPorts(["voice-track", "Voice Track", "audio"]),
    settings: createSettings(
      ["voice", "Voice Preset", "Canary One"],
      ["pace", "Pace", "Measured"],
      ["emotion", "Emotion", "Confident"],
    ),
  },
  {
    kind: "music",
    title: "Music Generator",
    subtitle: "Score the piece with adaptive stems",
    accentClassName: "from-emerald-400/24 via-emerald-400/8 to-transparent",
    inputs: createPorts(["script", "Script", "markdown"]),
    outputs: createPorts(["music-stem", "Music Stem", "audio"]),
    settings: createSettings(
      ["genre", "Genre", "Modern Hybrid"],
      ["energy", "Energy", "Rising"],
      ["mix", "Mix", "Broadcast"],
    ),
  },
  {
    kind: "export",
    title: "Export",
    subtitle: "Assemble final outputs for delivery",
    accentClassName: "from-white/18 via-white/8 to-transparent",
    inputs: createPorts(
      ["video", "Video Cut", "video"],
      ["voice-track", "Voice Track", "audio"],
      ["music-stem", "Music Stem", "audio"],
    ),
    outputs: createPorts(["package", "Delivery Package", "zip"]),
    settings: createSettings(
      ["destination", "Destination", "Campaign Folder"],
      ["format", "Master Format", "ProRes + WAV"],
      ["review", "Review Gate", "Enabled"],
    ),
  },
];

function makeNode(kind: WorkflowNodeKind, position: { x: number; y: number }): WorkflowGraphNode {
  const template = workflowTemplates.find((item) => item.kind === kind);
  if (!template) {
    throw new Error(`Unknown workflow template: ${kind}`);
  }

  return {
    id: `${kind}-${position.x}-${position.y}`,
    type: "workflowNode",
    position,
    data: {
      kind: template.kind,
      title: template.title,
      subtitle: template.subtitle,
      accentClassName: template.accentClassName,
      status: "idle",
      progress: 0,
      inputs: template.inputs,
      outputs: template.outputs,
      settings: template.settings,
      logs: [createLogEntry("Node ready for execution")],
    },
  };
}

export function createWorkflowSnapshot(): WorkflowSnapshot {
  const nodes: WorkflowGraphNode[] = [
    makeNode("research", { x: 40, y: 80 }),
    makeNode("script", { x: 340, y: 80 }),
    makeNode("storyboard", { x: 640, y: 80 }),
    makeNode("image", { x: 940, y: 40 }),
    makeNode("video", { x: 1240, y: 40 }),
    makeNode("voice", { x: 940, y: 260 }),
    makeNode("music", { x: 940, y: 460 }),
    makeNode("export", { x: 1240, y: 300 }),
  ];

  const edges: WorkflowGraphEdge[] = [
    { id: "e1", source: nodes[0].id, target: nodes[1].id, animated: true },
    { id: "e2", source: nodes[1].id, target: nodes[2].id, animated: true },
    { id: "e3", source: nodes[2].id, target: nodes[3].id, animated: true },
    { id: "e4", source: nodes[3].id, target: nodes[4].id, animated: true },
    { id: "e5", source: nodes[1].id, target: nodes[5].id, animated: true },
    { id: "e6", source: nodes[1].id, target: nodes[6].id, animated: true },
    { id: "e7", source: nodes[4].id, target: nodes[7].id, animated: true },
    { id: "e8", source: nodes[5].id, target: nodes[7].id, animated: true },
    { id: "e9", source: nodes[6].id, target: nodes[7].id, animated: true },
  ];

  return { nodes, edges };
}

export function createWorkflowNode({ template, position }: WorkflowNodeCreation): WorkflowGraphNode {
  return {
    id: `${template.kind}-${Date.now()}`,
    type: "workflowNode",
    position,
    data: {
      kind: template.kind,
      title: template.title,
      subtitle: template.subtitle,
      accentClassName: template.accentClassName,
      status: "idle",
      progress: 0,
      inputs: template.inputs,
      outputs: template.outputs,
      settings: template.settings,
      logs: [createLogEntry(`Dropped ${template.title} onto canvas`)],
    },
  };
}

export function createExecutionLogMessage(title: string, progress: number): WorkflowLogEntry {
  if (progress >= 100) {
    return createLogEntry(`${title} completed mock execution`, "success");
  }

  if (progress >= 50) {
    return createLogEntry(`${title} is processing downstream context`);
  }

  return createLogEntry(`${title} started execution`);
}
