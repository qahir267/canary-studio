"use client";

import { PageTransition } from "@/components/animations/page-transition";
import { OSCard } from "@/components/dashboard/os-card";
import { StudioHeader } from "@/components/navbar/studio-header";
import { StudioSidebar } from "@/components/sidebar/studio-sidebar";
import { CommandPalette, ThemeToggle, useTheme } from "@/components/ui";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { useSidebarState } from "@/hooks/use-sidebar-state";
import { useStudioShortcuts } from "@/hooks/use-studio-shortcuts";
import { shellClassName, surfaceClassName } from "@/styles/classes";
import type { Session } from "next-auth";
import { usePathname } from "next/navigation";

const authRoutes = new Set(["/login", "/signup"]);

export function StudioShell({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  const { open, setOpen } = useCommandPalette();
  const { cycleTheme } = useTheme();
  const { isOpen, isCollapsed, setIsOpen, setIsCollapsed } = useSidebarState();
  const pathname = usePathname();
  const isAuthRoute = authRoutes.has(pathname);

  useStudioShortcuts({
    onOpenCommandPalette: () => setOpen(true),
    onToggleTheme: cycleTheme,
  });

  if (isAuthRoute) {
    return (
      <main className={shellClassName}>
        <div className={surfaceClassName}>
          <div className="grid min-h-[calc(100vh-2rem)] place-items-center">
            <PageTransition>{children}</PageTransition>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={shellClassName}>
      <div className={surfaceClassName}>
        <div className="grid min-h-[calc(100vh-2rem)] gap-4 xl:grid-cols-[auto_minmax(0,1fr)]">
          <StudioSidebar
            isOpen={isOpen}
            isCollapsed={isCollapsed}
            onClose={() => setIsOpen(false)}
            onToggleCollapse={() => setIsCollapsed((current) => !current)}
          />

          <div className="grid min-h-0 gap-4">
            <StudioHeader
              session={session}
              onOpenSidebar={() => setIsOpen(true)}
              onOpenCommandPalette={() => setOpen(true)}
            />

            <OSCard
              title="Operating System"
              eyebrow="Canary Studio"
              className="rounded-[34px] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] p-4 sm:p-5"
              action={
                <div className="flex items-center gap-2 xl:hidden">
                  <ThemeToggle />
                </div>
              }
            >
              <PageTransition>{children}</PageTransition>
            </OSCard>
          </div>
        </div>
      </div>

      <CommandPalette open={open} onClose={() => setOpen(false)} onToggleTheme={cycleTheme} />
    </main>
  );
}
