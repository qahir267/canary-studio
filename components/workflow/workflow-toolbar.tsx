"use client";

import { Button } from "@/components/ui";
import { PanelRightOpen, Play, RotateCcw, Sparkles } from "lucide-react";

type WorkflowToolbarProps = {
  isRunning: boolean;
  onRun: () => void;
  onReset: () => void;
  onToggleInspector: () => void;
};

export function WorkflowToolbar({
  isRunning,
  onRun,
  onReset,
  onToggleInspector,
}: WorkflowToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" size="md" className="rounded-2xl px-5" onClick={onRun} disabled={isRunning}>
        <Play className="h-4 w-4" />
        {isRunning ? "Executing..." : "Run Mock Execution"}
      </Button>
      <Button variant="secondary" size="md" className="rounded-2xl px-5" onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
        Reset
      </Button>
      <Button variant="secondary" size="md" className="rounded-2xl px-5" onClick={onToggleInspector}>
        <PanelRightOpen className="h-4 w-4" />
        Toggle Inspector
      </Button>
      <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/55">
        <Sparkles className="h-4 w-4 text-lime" />
        Drag tools from the library and connect outputs to inputs
      </div>
    </div>
  );
}
