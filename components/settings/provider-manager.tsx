"use client";

import { OSCard } from "@/components/dashboard/os-card";
import { useEffect, useState } from "react";

type ProviderItem = {
  id: string;
  name: string;
  status: string;
  capabilities: string[];
  supportedModels: string[];
  pricing: Record<string, string>;
  rateLimits: Record<string, number>;
  healthStatus: string;
  apiKey: { label: string; maskedKey: string } | null;
};

type SessionUser = {
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
} | null;

export function ProviderManager() {
  const [providers, setProviders] = useState<ProviderItem[]>([]);
  const [session, setSession] = useState<SessionUser>(null);
  const [draftKeys, setDraftKeys] = useState<Record<string, string>>({});

  async function load() {
    const [providersResponse, sessionResponse] = await Promise.all([
      fetch("/api/providers", { cache: "no-store" }),
      fetch("/api/session", { cache: "no-store" }),
    ]);
    const providersData = (await providersResponse.json()) as { providers: ProviderItem[] };
    const sessionData = (await sessionResponse.json()) as { session: SessionUser };
    setProviders(providersData.providers);
    setSession(sessionData.session);
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function saveKey(providerId: string) {
    const rawKey = draftKeys[providerId];
    if (!rawKey) {
      return;
    }

    await fetch("/api/providers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        providerId,
        label: "Primary Key",
        rawKey,
      }),
    });

    await load();
    setDraftKeys((current) => ({ ...current, [providerId]: "" }));
  }

  return (
    <div className="grid gap-6">
      <OSCard title="User Profile" eyebrow="Authentication">
        <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
          <p className="text-sm text-white">{session?.user?.name ?? "Guest mode"}</p>
          <p className="mt-2 text-sm text-white/45">{session?.user?.email ?? "No active account session"}</p>
          <div className="mt-4 flex gap-2">
            <a href="/login" className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white/70">
              Login
            </a>
            <a href="/signup" className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white/70">
              Signup
            </a>
          </div>
        </div>
      </OSCard>

      <div className="grid gap-6 xl:grid-cols-2">
        {providers.map((provider) => (
          <OSCard key={provider.id} title={provider.name} eyebrow={provider.healthStatus}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Capabilities</p>
                  <p className="mt-3 text-sm text-white/60">{provider.capabilities.join(" · ")}</p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Pricing</p>
                  <p className="mt-3 text-sm text-white/60">{provider.pricing.base}</p>
                </div>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Supported models</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {provider.supportedModels.map((model) => (
                    <span key={model} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-white/55">
                      {model}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">Rate limits</p>
                <p className="mt-3 text-sm text-white/60">
                  {provider.rateLimits.requestsPerMinute} rpm · burst {provider.rateLimits.burst}
                </p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/32">API key</p>
                <p className="mt-3 text-sm text-white/60">{provider.apiKey?.maskedKey ?? "No API key stored"}</p>
                <div className="mt-3 flex gap-2">
                  <input
                    value={draftKeys[provider.id] ?? ""}
                    onChange={(event) => setDraftKeys((current) => ({ ...current, [provider.id]: event.target.value }))}
                    placeholder="Paste mock API key"
                    className="h-11 flex-1 rounded-2xl border border-white/10 bg-black/10 px-4 text-sm text-white outline-none"
                  />
                  <button onClick={() => void saveKey(provider.id)} className="rounded-2xl border border-white/10 px-4 text-sm text-white/70">
                    Save
                  </button>
                </div>
              </div>
            </div>
          </OSCard>
        ))}
      </div>
    </div>
  );
}
