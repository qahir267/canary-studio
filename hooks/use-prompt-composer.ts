"use client";

import { aspectRatioOptions, qualityOptions, styleOptions } from "@/config/generator";
import { promptSuggestions } from "@/lib/mock/dashboard";
import type { PromptComposerState } from "@/types/dashboard";
import { useState } from "react";

const initialState: PromptComposerState = {
  prompt: promptSuggestions[0],
  aspectRatio: aspectRatioOptions[0].value,
  quality: qualityOptions[0].value,
  style: styleOptions[0].value,
};

export function usePromptComposer() {
  const [state, setState] = useState<PromptComposerState>(initialState);

  function setPrompt(prompt: string) {
    setState((current) => ({ ...current, prompt }));
  }

  function setAspectRatio(aspectRatio: string) {
    setState((current) => ({ ...current, aspectRatio }));
  }

  function setQuality(quality: string) {
    setState((current) => ({ ...current, quality }));
  }

  function setStyle(style: string) {
    setState((current) => ({ ...current, style }));
  }

  function applySuggestion(prompt: string) {
    setPrompt(prompt);
  }

  return {
    state,
    setPrompt,
    setAspectRatio,
    setQuality,
    setStyle,
    applySuggestion,
  };
}
