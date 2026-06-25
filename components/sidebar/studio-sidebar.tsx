"use client";

import { SidebarNavItem } from "@/components/sidebar/sidebar-nav-item";
import { GlassPanel } from "@/components/ui";
import { appConfig } from "@/config/app";
import { navigationGroups, studioRoutes } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, PanelLeftClose, PanelLeftOpen, Sparkles } from "lucide-react";

type StudioSidebarProps = {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
};

function SidebarContent({
  collapsed,
  onNavigate,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onToggleCollapse: () => void;
}) {
  return (
    <GlassPanel
      className={cn(
        "flex h-full flex-col rounded-[28px] bg-[rgba(11,11,14,0.88)] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.5)]",
        collapsed ? "w-[92px]" : "w-[296px]",
      )}
    >
      <div className="flex items-center justify-between gap-3 px-2 py-2">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lime via-lime/70 to-magenta text-black shadow-[0_10px_30px_rgba(200,255,61,0.2)]">
            <Sparkles className="h-5 w-5" />
          </div>
          {!collapsed ? (
            <div>
              <p className="text-sm font-semibold text-white">{appConfig.name}</p>
              <p className="text-xs uppercase tracking-[0.24em] text-white/38">AI Operating System</p>
            </div>
          ) : null}
        </div>

        <button
          onClick={onToggleCollapse}
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/55 transition hover:bg-white/[0.06] hover:text-white xl:inline-flex"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <div className="mt-4 flex-1 space-y-5 overflow-y-auto px-1 pb-2">
        {navigationGroups.map((group) => (
          <div key={group.id}>
            {!collapsed ? (
              <p className="mb-2 px-3 text-[11px] uppercase tracking-[0.28em] text-white/28">{group.label}</p>
            ) : null}
            <div className="space-y-1">
              {studioRoutes
                .filter((route) => route.group === group.id)
                .map((route) => (
                  <SidebarNavItem
                    key={route.id}
                    route={route}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-[22px] border border-white/8 bg-white/[0.03] p-3">
        {!collapsed ? (
          <>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white">Workspace Prime</p>
                <p className="mt-1 text-xs text-white/40">24 collaborators active</p>
              </div>
              <div className="rounded-full border border-lime/20 bg-lime/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-lime">
                Live
              </div>
            </div>
            <button className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/45 transition hover:text-white">
              Open workspace settings
              <ChevronLeft className="h-3 w-3 rotate-180" />
            </button>
          </>
        ) : (
          <div className="flex justify-center">
            <div className="h-3 w-3 rounded-full bg-lime shadow-[0_0_18px_rgba(200,255,61,0.9)]" />
          </div>
        )}
      </div>
    </GlassPanel>
  );
}

export function StudioSidebar({
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
}: StudioSidebarProps) {
  return (
    <>
      <div className="hidden xl:block">
        <SidebarContent collapsed={isCollapsed} onToggleCollapse={onToggleCollapse} />
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex xl:hidden"
          >
            <button className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative h-full p-3"
            >
              <SidebarContent collapsed={false} onNavigate={onClose} onToggleCollapse={onToggleCollapse} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
