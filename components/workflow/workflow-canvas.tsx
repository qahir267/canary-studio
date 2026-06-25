"use client";

import { WorkflowNode } from "@/components/workflow/workflow-node";
import { workflowTemplates } from "@/services/workflow/mock-workflow";
import type { WorkflowGraphEdge, WorkflowGraphNode, WorkflowTemplate } from "@/types/workflow";
import {
  Background,
  ConnectionLineType,
  Controls,
  MiniMap,
  type NodeTypes,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useMemo } from "react";

type WorkflowCanvasInnerProps = {
  nodes: WorkflowGraphNode[];
  edges: WorkflowGraphEdge[];
  onNodesChange: (changes: NodeChange<WorkflowGraphNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<WorkflowGraphEdge>[]) => void;
  onConnect: (connection: Connection) => void;
  onDropTemplate: (template: WorkflowTemplate, position: { x: number; y: number }) => void;
  onSelectionChange: (nodeId: string | null) => void;
};

function WorkflowNodeAdapter(props: NodeProps) {
  return <WorkflowNode {...(props as NodeProps<WorkflowGraphNode>)} />;
}

const nodeTypes: NodeTypes = {
  workflowNode: WorkflowNodeAdapter,
};

function WorkflowCanvasInner({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onDropTemplate,
  onSelectionChange,
}: WorkflowCanvasInnerProps) {
  const { screenToFlowPosition } = useReactFlow();

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const kind = event.dataTransfer.getData("application/canary-workflow-node");
      const template = workflowTemplates.find((item) => item.kind === kind);
      if (!template) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      onDropTemplate(template, position);
    },
    [onDropTemplate, screenToFlowPosition],
  );

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const defaultEdgeOptions = useMemo(
    () => ({
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "rgba(200, 255, 61, 0.7)",
        strokeWidth: 2,
      },
    }),
    [],
  );

  return (
    <div className="h-[780px] overflow-hidden rounded-[28px] border border-white/8 bg-[#0b0d12]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
        minZoom={0.35}
        maxZoom={1.5}
        defaultEdgeOptions={defaultEdgeOptions}
        connectionLineType={ConnectionLineType.SmoothStep}
        onSelectionChange={({ nodes: selectedNodes }) => onSelectionChange(selectedNodes[0]?.id ?? null)}
        className="workflow-flow"
      >
        <Background color="rgba(255,255,255,0.08)" gap={24} size={1} />
        <Controls className="!rounded-2xl !border !border-white/10 !bg-[#0d1118]/90 !text-white" />
        <MiniMap
          pannable
          zoomable
          className="!rounded-2xl !border !border-white/10 !bg-[#0d1118]/90"
          nodeColor={() => "#c8ff3d"}
          maskColor="rgba(5, 5, 5, 0.5)"
        />
      </ReactFlow>
    </div>
  );
}

type WorkflowCanvasProps = WorkflowCanvasInnerProps;

export function WorkflowCanvas(props: WorkflowCanvasProps) {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
