import { createExecutionLogMessage } from "@/services/workflow/mock-workflow";
import type {
  WorkflowExecutionFrame,
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowNodeStatus,
} from "@/types/workflow";

export function getOrderedNodeIds(nodes: WorkflowGraphNode[], edges: WorkflowGraphEdge[]) {
  const incoming = new Map<string, number>();
  const outgoing = new Map<string, string[]>();

  for (const node of nodes) {
    incoming.set(node.id, 0);
    outgoing.set(node.id, []);
  }

  for (const edge of edges) {
    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
    outgoing.set(edge.source, [...(outgoing.get(edge.source) ?? []), edge.target]);
  }

  const queue = [...nodes.filter((node) => (incoming.get(node.id) ?? 0) === 0).map((node) => node.id)];
  const ordered: string[] = [];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) {
      break;
    }

    ordered.push(current);

    for (const target of outgoing.get(current) ?? []) {
      const nextCount = (incoming.get(target) ?? 0) - 1;
      incoming.set(target, nextCount);
      if (nextCount === 0) {
        queue.push(target);
      }
    }
  }

  return ordered.length === nodes.length ? ordered : nodes.map((node) => node.id);
}

export function createMockExecutionFrames(
  nodes: WorkflowGraphNode[],
  edges: WorkflowGraphEdge[],
): WorkflowExecutionFrame[] {
  const orderedIds = getOrderedNodeIds(nodes, edges);
  const frames: WorkflowExecutionFrame[] = [];

  for (const nodeId of orderedIds) {
    const node = nodes.find((item) => item.id === nodeId);
    if (!node) {
      continue;
    }

    for (const progress of [12, 46, 78, 100]) {
      const status: WorkflowNodeStatus = progress >= 100 ? "success" : "running";
      frames.push({
        nodeId,
        progress,
        status,
        log: createExecutionLogMessage(node.data.title, progress),
      });
    }
  }

  return frames;
}

export function resetWorkflowNodes(nodes: WorkflowGraphNode[]) {
  return nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      status: "idle" as const,
      progress: 0,
      logs: node.data.logs.length > 0 ? [node.data.logs[0]] : [],
    },
  }));
}
