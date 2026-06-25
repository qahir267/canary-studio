"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { Sparkles } from "lucide-react";

export function PromoBanner() {
  return (
    <FadeIn y={-18}>
      <div className="glass-panel relative overflow-hidden rounded-full border border-lime/40 bg-lime/90 px-5 py-3 text-black shadow-glow">
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-magenta/30 to-transparent" />
        <div className="relative flex items-center gap-3">
          <span className="rounded-full bg-black/10 p-2">
            <Sparkles className="h-4 w-4" />
          </span>
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">
            New drop: Soul Engine Motion now ships with magenta-grade prompt memory
          </p>
        </div>
      </div>
    </FadeIn>
  );
}
