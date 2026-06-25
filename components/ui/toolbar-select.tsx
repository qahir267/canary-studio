import { ChevronDown } from "lucide-react";

type ToolbarSelectProps = {
  label: string;
};

export function ToolbarSelect({ label }: ToolbarSelectProps) {
  return (
    <button className="flex h-12 items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white/80">
      {label}
      <ChevronDown className="h-4 w-4" />
    </button>
  );
}
