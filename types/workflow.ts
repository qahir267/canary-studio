import type { Edge, Node, XYPosition } from "@xyflow/react";

export type WorkflowNodeKind =
  | "research"
  | "script"
  | "storyboard"
  | "image"
  | "video"
  | "voice"
  | "music"
  | "export";

export type WorkflowNodeStatus = "idle" | "queued" | "running" | "success" | "error";

export type WorkflowPort = {
  id: string;
  label: string;
  type: string;
};

export type WorkflowSetting = {
  id: string;
  label: string;
  value: string;
};

export type WorkflowLogEntry = {
  id: string;
  level: "info" | "success" | "warning";
  message: string;
  timestamp: string;
};

export type WorkflowNodePayload = {
  kind: WorkflowNodeKind;
  title: string;
  subtitle: string;
  accentClassName: string;
  status: WorkflowNodeStatus;
  progress: number;
  inputs: WorkflowPort[];
  outputs: WorkflowPort[];
  settings: WorkflowSetting[];
  logs: WorkflowLogEntry[];
};

export type WorkflowGraphNode = Node<WorkflowNodePayload>;
export type WorkflowGraphEdge = Edge;

export type WorkflowTemplate = {
  kind: WorkflowNodeKind;
  title: string;
  subtitle: string;
  accentClassName: string;
  inputs: WorkflowPort[];
  outputs: WorkflowPort[];
  settings: WorkflowSetting[];
};

export type WorkflowSnapshot = {
  nodes: WorkflowGraphNode[];
  edges: WorkflowGraphEdge[];
};

export type WorkflowExecutionFrame = {
  nodeId: string;
  status: WorkflowNodeStatus;
  progress: number;
  log: WorkflowLogEntry;
};

export type WorkflowNodeCreation = {
  template: WorkflowTemplate;
  position: XYPosition;
};
