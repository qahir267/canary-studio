"use client";

import { useEffect } from "react";

type UseStudioShortcutsOptions = {
  onOpenCommandPalette: () => void;
  onToggleTheme: () => void;
};

export function useStudioShortcuts({
  onOpenCommandPalette,
  onToggleTheme,
}: UseStudioShortcutsOptions) {
  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      const lowerKey = event.key.toLowerCase();

      if ((event.metaKey || event.ctrlKey) && lowerKey === "t") {
        event.preventDefault();
        onToggleTheme();
        return;
      }

      if (!event.metaKey && !event.ctrlKey && lowerKey === "/") {
        event.preventDefault();
        onOpenCommandPalette();
      }
    }

    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [onOpenCommandPalette, onToggleTheme]);
}
