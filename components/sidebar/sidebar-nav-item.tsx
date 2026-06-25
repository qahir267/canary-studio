"use client";

import { StudioIcon } from "@/components/sidebar/studio-icon";
import { cn } from "@/lib/utils";
import type { StudioRoute } from "@/types/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarNavItemProps = {
  route: StudioRoute;
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function SidebarNavItem({ route, collapsed = false, onNavigate }: SidebarNavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === route.href;

  return (
    <Link href={route.href} onClick={onNavigate} className="block">
      <motion.div
        whileHover={{ x: 3 }}
        transition={{ duration: 0.15 }}
        className={cn(
          "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition",
          isActive ? "bg-white/[0.08] text-white" : "text-white/56 hover:bg-white/[0.04] hover:text-white/90",
          collapsed && "justify-center px-2",
        )}
      >
        {isActive ? (
          <motion.div
            layoutId="sidebar-active-pill"
            className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.06]"
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          />
        ) : null}
        <StudioIcon icon={route.icon} className="relative h-4 w-4 shrink-0" />
        {!collapsed ? (
          <>
            <span className="relative flex-1">{route.label}</span>
            {route.shortcut ? (
              <span className="relative text-[10px] uppercase tracking-[0.18em] text-white/30">{route.shortcut}</span>
            ) : null}
          </>
        ) : null}
      </motion.div>
    </Link>
  );
}
