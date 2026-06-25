"use client";

import { Search } from "lucide-react";

type SearchInputProps = {
  onFocusAction: () => void;
};

export function SearchInput({ onFocusAction }: SearchInputProps) {
  return (
    <button
      onClick={onFocusAction}
      className="group flex h-11 w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-left transition hover:border-white/15 hover:bg-white/[0.06]"
    >
      <Search className="h-4 w-4 text-white/35 transition group-hover:text-white/50" />
      <span className="flex-1 text-sm text-white/45">Search projects, workflows, agents, models...</span>
      <span className="rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-white/35">
        ⌘K
      </span>
    </button>
  );
}
