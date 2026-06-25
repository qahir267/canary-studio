"use client";

import { workflowTemplates } from "@/services/workflow/mock-workflow";
import type { WorkflowTemplate } from "@/types/workflow";

type WorkflowLibraryProps = {
  onAddNode: (template: WorkflowTemplate) => void;
};

export function WorkflowLibrary({ onAddNode }: WorkflowLibraryProps) {
  return (
    <div className="space-y-3">
      {workflowTemplates.map((template) => (
        <button
          key={template.kind}
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData("application/canary-workflow-node", template.kind);
            event.dataTransfer.effectAllowed = "move";
          }}
          onDoubleClick={() => onAddNode(template)}
          className="group relative w-full overflow-hidden rounded-[22px] border border-white/8 bg-white/[0.03] p-4 text-left transition hover:border-white/14 hover:bg-white/[0.06]"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${template.accentClassName} opacity-80`} />
          <div className="relative">
            <p className="text-sm font-medium text-white">{template.title}</p>
            <p className="mt-2 text-xs leading-5 text-white/48">{template.subtitle}</p>
            <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/34">
              <span>{template.inputs.length} in</span>
              <span>{template.outputs.length} out</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
