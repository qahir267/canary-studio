"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { PromptSuggestions } from "@/components/generators/prompt-suggestions";
import { PromptToolbar } from "@/components/generators/prompt-toolbar";
import { Button, GlassPanel } from "@/components/ui";
import { usePromptComposer } from "@/hooks/use-prompt-composer";
import { promptSuggestions } from "@/lib/mock/dashboard";
import { subduedButtonClassName } from "@/styles/classes";
import { History, ImagePlus, Users } from "lucide-react";

export function PromptComposer() {
  const { state, setPrompt, applySuggestion } = usePromptComposer();

  return (
    <FadeIn delay={0.16} y={24}>
      <GlassPanel className="rounded-[32px] p-5 shadow-glow md:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-lime">Prompt Lab</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Compose the next render</h2>
          </div>
          <div className="flex gap-3">
            <button className={subduedButtonClassName}>
              <History className="h-4 w-4" />
              History
            </button>
            <button className={subduedButtonClassName}>
              <Users className="h-4 w-4" />
              Community
            </button>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="flex flex-col gap-4 xl:flex-row">
            <Button
              variant="secondary"
              className="h-14 min-w-[170px] rounded-[24px] border-dashed border-lime/40 bg-lime/10 text-lime hover:bg-lime/15 hover:border-lime/50"
            >
              <ImagePlus className="h-4 w-4" />
              Upload Reference
            </Button>
            <label className="relative block flex-1">
              <textarea
                rows={5}
                value={state.prompt}
                onChange={(event) => setPrompt(event.target.value)}
                className="min-h-[136px] w-full resize-none rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/30 focus:border-lime/40 focus:bg-white/[0.07]"
                placeholder="Describe the world you want Canary Studio to render..."
              />
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/30">
                <span>Prompt memory enabled</span>
                <span>Creative fidelity 98%</span>
              </div>
            </label>
          </div>

          <PromptToolbar />

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <PromptSuggestions suggestions={promptSuggestions.slice(1)} onSelect={applySuggestion} />
            <Button variant="primary" size="lg" className="rounded-[22px]">
              Generate
            </Button>
          </div>
        </div>
      </GlassPanel>
    </FadeIn>
  );
}
