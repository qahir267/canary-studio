"use client";

import { GlassPanel } from "@/components/ui";
import type { WorkflowGraphNode } from "@/types/workflow";

type WorkflowInspectorProps = {
  node: WorkflowGraphNode | null;
};

export function WorkflowInspector({ node }: WorkflowInspectorProps) {
  if (!node) {
    return (
      <GlassPanel className="rounded-[28px] p-5">
        <p className="text-sm uppercase tracking-[0.24em] text-white/35">Inspector</p>
        <p className="mt-4 text-sm leading-7 text-white/48">
          Select a node to inspect inputs, outputs, settings, progress, and execution logs.
        </p>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="rounded-[28px] p-5">
      <p className="text-sm uppercase tracking-[0.24em] text-white/35">Inspector</p>
      <h3 className="mt-3 text-xl font-semibold text-white">{node.data.title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/48">{node.data.subtitle}</p>

      <div className="mt-5 space-y-5">
        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Status</p>
          <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between text-sm text-white">
              <span>{node.data.status}</span>
              <span>{node.data.progress}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/8">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-lime to-magenta"
                style={{ width: `${node.data.progress}%` }}
              />
            </div>
          </div>
        </section>

        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Inputs</p>
          <div className="mt-3 space-y-2">
            {node.data.inputs.map((input) => (
              <div key={input.id} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <p className="text-sm text-white">{input.label}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{input.type}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Outputs</p>
          <div className="mt-3 space-y-2">
            {node.data.outputs.map((output) => (
              <div key={output.id} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <p className="text-sm text-white">{output.label}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{output.type}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Settings</p>
          <div className="mt-3 space-y-2">
            {node.data.settings.map((setting) => (
              <div key={setting.id} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <p className="text-sm text-white">{setting.label}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{setting.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Logs</p>
          <div className="mt-3 space-y-2">
            {node.data.logs.map((log) => (
              <div key={log.id} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <p className="text-sm text-white/70">{log.message}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{log.timestamp}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlassPanel>
  );
}
