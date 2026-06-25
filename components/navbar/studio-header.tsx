"use client";

import { SearchInput, ThemeToggle } from "@/components/ui";
import { appConfig } from "@/config/app";
import { studioRoutes } from "@/config/navigation";
import { Bell, Command, LogOut, Menu, PanelTop, Sparkle, UserCircle2 } from "lucide-react";
import type { Session } from "next-auth";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

type StudioHeaderProps = {
  session: Session | null;
  onOpenSidebar: () => void;
  onOpenCommandPalette: () => void;
};

export function StudioHeader({ session, onOpenSidebar, onOpenCommandPalette }: StudioHeaderProps) {
  const pathname = usePathname();
  const currentRoute = studioRoutes.find((route) => route.href === pathname) ?? studioRoutes[0];

  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/70 transition hover:bg-white/[0.07] xl:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm uppercase tracking-[0.28em] text-white/34">{currentRoute.label}</p>
              <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-white/38 sm:inline-flex">
                <Sparkle className="h-3 w-3" />
                Production Preview
              </div>
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">{appConfig.name}</h1>
          </div>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            onClick={onOpenCommandPalette}
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white/65 transition hover:bg-white/[0.07] hover:text-white"
          >
            <Command className="h-4 w-4" />
            {appConfig.commandHint}
          </button>
          <ThemeToggle />
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/70 transition hover:bg-white/[0.07]">
            <Bell className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/70">
            <UserCircle2 className="h-4 w-4" />
            <div className="text-left">
              <p className="text-sm text-white">{session?.user?.name ?? "Guest"}</p>
              <p className="text-[11px] text-white/40">{session?.user?.email ?? "Ephemeral session"}</p>
            </div>
          </div>
          <button
            onClick={() => void signOut({ callbackUrl: "/login" })}
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white/65 transition hover:bg-white/[0.07] hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <SearchInput onFocusAction={onOpenCommandPalette} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white/70 transition hover:bg-white/[0.07]">
            <PanelTop className="h-4 w-4" />
            Global Search
          </button>
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white/70 transition hover:bg-white/[0.07]">
            Quick Capture
          </button>
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white/70 transition hover:bg-white/[0.07]">
            Shortcuts
          </button>
        </div>
      </div>
    </header>
  );
}
