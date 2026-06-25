"use client";

import { cn } from "@/lib/utils";
import type { WorkflowGraphNode } from "@/types/workflow";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { CircleCheckBig, Clock3, LoaderCircle, TriangleAlert } from "lucide-react";

const statusMeta = {
  idle: {
    label: "Idle",
    className: "text-white/40",
    icon: Clock3,
  },
  queued: {
    label: "Queued",
    className: "text-cyan-300",
    icon: Clock3,
  },
  running: {
    label: "Running",
    className: "text-lime",
    icon: LoaderCircle,
  },
  success: {
    label: "Success",
    className: "text-emerald-300",
    icon: CircleCheckBig,
  },
  error: {
    label: "Error",
    className: "text-rose-300",
    icon: TriangleAlert,
  },
};

export function WorkflowNode({ data, selected }: NodeProps<WorkflowGraphNode>) {
  const status = statusMeta[data.status];
  const StatusIcon = status.icon;

  return (
    <div
      className={cn(
        "group relative min-w-[280px] overflow-hidden rounded-[24px] border bg-[#0f1117]/95 p-4 shadow-[0_22px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl",
        selected ? "border-lime/40 ring-1 ring-lime/25" : "border-white/10",
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", data.accentClassName)} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-white/20 !bg-[#0d1118]"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-white/20 !bg-[#0d1118]"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-white">{data.title}</p>
            <p className="mt-1 text-sm leading-6 text-white/48">{data.subtitle}</p>
          </div>
          <div className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium", status.className)}>
            <StatusIcon className={cn("h-3.5 w-3.5", data.status === "running" && "animate-spin")} />
            {status.label}
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/35">
            <span>Progress</span>
            <span>{data.progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/8">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-lime via-lime to-magenta transition-[width] duration-300"
              style={{ width: `${data.progress}%` }}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-white/8 bg-black/15 p-3">
            <p className="uppercase tracking-[0.18em] text-white/30">Inputs</p>
            <p className="mt-2 text-white">{data.inputs.length}</p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-black/15 p-3">
            <p className="uppercase tracking-[0.18em] text-white/30">Outputs</p>
            <p className="mt-2 text-white">{data.outputs.length}</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/8 bg-black/15 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/30">Latest Log</p>
          <p className="mt-2 text-xs leading-5 text-white/60">
            {data.logs[0]?.message ?? "No execution logs yet"}
          </p>
        </div>
      </div>
    </div>
  );
}
