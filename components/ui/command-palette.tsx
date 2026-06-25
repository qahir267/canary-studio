"use client";

import { Button, GlassPanel } from "@/components/ui";
import { studioRoutes } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { platformRuntime } from "@/services/platform/runtime";
import type { CommandAction } from "@/types/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
};

const commandActions: CommandAction[] = [
  {
    id: "theme-cycle",
    label: "Cycle theme",
    description: "Rotate between dark, graphite, and midnight.",
    group: "Actions",
    shortcut: "⌘T",
  },
  {
    id: "new-project",
    label: "New project",
    description: "Create a fresh project shell with reusable defaults.",
    group: "Actions",
    shortcut: "N",
  },
];

export function CommandPalette({ open, onClose, onToggleTheme }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  const results = useMemo(() => {
    const search = deferredQuery.trim().toLowerCase();

    const routeItems = studioRoutes.map((route) => ({
      id: route.id,
      title: route.label,
      description: route.description,
      meta: route.shortcut ?? "Open",
      group: "Pages",
      action: () => {
        router.push(route.href);
        onClose();
      },
    }));

    const providerItems = platformRuntime.pluginRegistry.listProviders().map((provider) => ({
      id: provider.id,
      title: provider.name,
      description: `${provider.capabilities.join(" · ")} provider`,
      meta: provider.status,
      group: "Providers",
      action: onClose,
    }));

    const actionItems = commandActions.map((action) => ({
      id: action.id,
      title: action.label,
      description: action.description,
      meta: action.shortcut ?? "",
      group: action.group,
      action: () => {
        if (action.id === "theme-cycle") {
          onToggleTheme();
        }
        onClose();
      },
    }));

    const items = [...routeItems, ...actionItems, ...providerItems];
    if (!search) {
      return items;
    }

    return items.filter((item) =>
      `${item.title} ${item.description} ${item.group} ${item.meta}`.toLowerCase().includes(search),
    );
  }, [deferredQuery, onClose, onToggleTheme, router]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="w-full max-w-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <GlassPanel className="overflow-hidden rounded-[32px] border-white/10 bg-[rgba(12,12,16,0.96)]">
              <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
                <Search className="h-4 w-4 text-white/40" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search pages, providers, actions..."
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                />
                <Button variant="ghost" size="sm" onClick={onClose}>
                  Esc
                </Button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-3">
                {results.length === 0 ? (
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6 text-center text-sm text-white/50">
                    No results found for “{query}”.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {results.map((item) => (
                      <button
                        key={item.group + item.id}
                        onClick={item.action}
                        className={cn(
                          "flex w-full items-center justify-between rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3 text-left transition",
                          "hover:border-white/15 hover:bg-white/[0.06]",
                        )}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-sm text-white">
                            <span>{item.title}</span>
                            <span className="rounded-full bg-white/6 px-2 py-0.5 text-[10px] uppercase tracking-[0.22em] text-white/38">
                              {item.group}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-white/45">{item.description}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Sparkles className="h-4 w-4 text-lime/70" />
                          <span className="text-xs uppercase tracking-[0.22em] text-white/35">{item.meta}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </GlassPanel>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
