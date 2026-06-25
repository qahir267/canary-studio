"use client";

import { OSCard } from "@/components/dashboard/os-card";
import { StudioPageHeader } from "@/components/dashboard/studio-page-header";
import { WorkflowCanvas } from "@/components/workflow/workflow-canvas";
import { WorkflowInspector } from "@/components/workflow/workflow-inspector";
import { WorkflowLibrary } from "@/components/workflow/workflow-library";
import { WorkflowToolbar } from "@/components/workflow/workflow-toolbar";
import {
  createWorkflowNode,
  createWorkflowSnapshot,
  workflowTemplates,
} from "@/services/workflow/mock-workflow";
import { createMockExecutionFrames, resetWorkflowNodes } from "@/services/workflow/workflow-engine";
import { cn } from "@/lib/utils";
import type {
  WorkflowExecutionFrame,
  WorkflowGraphEdge,
  WorkflowGraphNode,
  WorkflowTemplate,
} from "@/types/workflow";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
} from "@xyflow/react";
import { useEffect, useMemo, useRef, useState, startTransition } from "react";

export function WorkflowEngine() {
  const initialSnapshot = useMemo(() => createWorkflowSnapshot(), []);
  const [nodes, setNodes] = useState<WorkflowGraphNode[]>(initialSnapshot.nodes);
  const [edges, setEdges] = useState<WorkflowGraphEdge[]>(initialSnapshot.edges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(initialSnapshot.nodes[0]?.id ?? null);
  const [isRunning, setIsRunning] = useState(false);
  const [showInspector, setShowInspector] = useState(true);
  const frameTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? null;

  useEffect(() => {
    return () => {
      if (frameTimer.current) {
        clearTimeout(frameTimer.current);
      }
    };
  }, []);

  const onNodesChange = (changes: NodeChange<WorkflowGraphNode>[]) => {
    setNodes((current) => applyNodeChanges(changes, current));
  };

  const onEdgesChange = (changes: EdgeChange<WorkflowGraphEdge>[]) => {
    setEdges((current) => applyEdgeChanges(changes, current));
  };

  const onConnect = (connection: Connection) => {
    setEdges((current) =>
      addEdge(
        {
          ...connection,
          id: `edge-${connection.source}-${connection.target}-${Date.now()}`,
          animated: true,
          type: "smoothstep",
          style: {
            stroke: "rgba(200,255,61,0.7)",
            strokeWidth: 2,
          },
        },
        current,
      ),
    );
  };

  const applyExecutionFrame = (frame: WorkflowExecutionFrame) => {
    setNodes((current) =>
      current.map((node) => {
        if (node.id !== frame.nodeId) {
          return node;
        }

        return {
          ...node,
          data: {
            ...node.data,
            status: frame.status,
            progress: frame.progress,
            logs: [frame.log, ...node.data.logs].slice(0, 8),
          },
        };
      }),
    );
  };

  const runExecution = () => {
    if (isRunning) {
      return;
    }

    setIsRunning(true);

    setNodes((current) =>
      current.map((node) => ({
        ...node,
        data: {
          ...node.data,
          status: "queued",
          progress: 0,
          logs: [
            {
              id: `${node.id}-queued`,
              level: "info",
              message: `${node.data.title} queued for mock execution`,
              timestamp: "Now",
            },
            ...node.data.logs.slice(0, 6),
          ],
        },
      })),
    );

    const frames = createMockExecutionFrames(nodes, edges);
    let frameIndex = 0;

    const tick = () => {
      const frame = frames[frameIndex];
      if (!frame) {
        setIsRunning(false);
        return;
      }

      startTransition(() => {
        applyExecutionFrame(frame);
      });

      frameIndex += 1;
      frameTimer.current = setTimeout(tick, 260);
    };

    tick();
  };

  const resetExecution = () => {
    if (frameTimer.current) {
      clearTimeout(frameTimer.current);
    }
    setIsRunning(false);
    setNodes((current) => resetWorkflowNodes(current));
  };

  const addNodeFromTemplate = (template: WorkflowTemplate) => {
    const node = createWorkflowNode({
      template,
      position: {
        x: 240 + Math.random() * 180,
        y: 180 + Math.random() * 180,
      },
    });
    setNodes((current) => [...current, node]);
    setSelectedNodeId(node.id);
  };

  const dropNodeFromTemplate = (template: WorkflowTemplate, position: { x: number; y: number }) => {
    const node = createWorkflowNode({ template, position });
    setNodes((current) => [...current, node]);
    setSelectedNodeId(node.id);
  };

  const totalConnections = edges.length;
  const activeTemplates = workflowTemplates.length;

  return (
    <div className="grid gap-6">
      <StudioPageHeader
        eyebrow="Workflow Engine"
        title="Visual AI pipeline orchestration"
        description="Design, connect, inspect, and execute AI systems as a node graph. Every block exposes inputs, outputs, progress, settings, and logs, with mock execution only."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <OSCard title={String(activeTemplates)} eyebrow="Tool Library" className="rounded-[26px] p-4">
          <p className="text-sm text-white/45">Reusable workflow blocks ready for drag-and-drop.</p>
        </OSCard>
        <OSCard title={String(nodes.length)} eyebrow="Nodes on Canvas" className="rounded-[26px] p-4">
          <p className="text-sm text-white/45">Visual modules in the current production graph.</p>
        </OSCard>
        <OSCard title={String(totalConnections)} eyebrow="Connections" className="rounded-[26px] p-4">
          <p className="text-sm text-white/45">Directed edges routing context and creative outputs.</p>
        </OSCard>
      </div>

      <OSCard title="Workflow Builder" eyebrow="Canvas" className="overflow-hidden p-4 sm:p-5">
        <div className="space-y-5">
          <WorkflowToolbar
            isRunning={isRunning}
            onRun={runExecution}
            onReset={resetExecution}
            onToggleInspector={() => setShowInspector((current) => !current)}
          />

          <div className={cn("grid gap-5", showInspector ? "xl:grid-cols-[260px_minmax(0,1fr)_320px]" : "xl:grid-cols-[260px_minmax(0,1fr)]")}>
            <OSCard title="Node Library" eyebrow="Drag Tools" className="rounded-[28px] p-4">
              <WorkflowLibrary onAddNode={addNodeFromTemplate} />
            </OSCard>

            <WorkflowCanvas
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onDropTemplate={dropNodeFromTemplate}
              onSelectionChange={setSelectedNodeId}
            />

            {showInspector ? <WorkflowInspector node={selectedNode} /> : null}
          </div>
        </div>
      </OSCard>
    </div>
  );
}
