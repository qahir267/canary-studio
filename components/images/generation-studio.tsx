"use client";

import { OSCard } from "@/components/dashboard/os-card";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type ProjectItem = { id: string; name: string };
type ProviderItem = { id: string; name: string };
type WorkflowItem = { id: string; name: string };
type GenerationItem = { id: string; prompt: string; progress: number; status: string; createdAt: string };
type AssetItem = { id: string; name: string; previewUrl: string };

export function GenerationStudio() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [providers, setProviders] = useState<ProviderItem[]>([]);
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([]);
  const [generations, setGenerations] = useState<GenerationItem[]>([]);
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [prompt, setPrompt] = useState("Premium launch campaign frame with cinematic lime atmosphere");
  const [projectId, setProjectId] = useState("");
  const [providerId, setProviderId] = useState("");
  const [workflowId, setWorkflowId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function refresh() {
    const [projectsResponse, providersResponse, generationsResponse, assetsResponse] = await Promise.all([
      fetch("/api/projects", { cache: "no-store" }),
      fetch("/api/providers", { cache: "no-store" }),
      fetch("/api/generations", { cache: "no-store" }),
      fetch("/api/assets", { cache: "no-store" }),
    ]);

    const projectsData = (await projectsResponse.json()) as { projects: ProjectItem[] };
    const providersData = (await providersResponse.json()) as { providers: ProviderItem[] };
    const generationsData = (await generationsResponse.json()) as {
      generations: GenerationItem[];
      workflows: WorkflowItem[];
    };
    const assetsData = (await assetsResponse.json()) as { assets: AssetItem[] };

    setProjects(projectsData.projects);
    setProviders(providersData.providers);
    setWorkflows(generationsData.workflows);
    setGenerations(generationsData.generations);
    setAssets(assetsData.assets);

    setProjectId((current) => current || projectsData.projects[0]?.id || "");
    setProviderId((current) => current || providersData.providers[0]?.id || "");
    setWorkflowId((current) => current || generationsData.workflows[0]?.id || "");
  }

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => {
      void refresh();
    }, 1200);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const latestAsset = useMemo(() => assets[0] ?? null, [assets]);

  async function handleGenerate() {
    setSubmitting(true);
    await fetch("/api/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        projectId,
        providerId,
        workflowId,
        settings: {
          style: "Cinematic",
          aspectRatio: "16:9",
          quality: "Ultra",
        },
      }),
    });
    await refresh();
    setSubmitting(false);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_380px]">
      <OSCard title="Generation Pipeline" eyebrow="Prompt → Workflow → Provider → Engine → Asset → Project">
        <div className="grid gap-4">
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={6}
            className="w-full resize-none rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-white outline-none"
          />
          <div className="grid gap-3 md:grid-cols-3">
            <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="h-12 rounded-2xl border border-white/10 bg-[#11131a] px-4 text-white">
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            <select value={workflowId} onChange={(event) => setWorkflowId(event.target.value)} className="h-12 rounded-2xl border border-white/10 bg-[#11131a] px-4 text-white">
              {workflows.map((workflow) => (
                <option key={workflow.id} value={workflow.id}>
                  {workflow.name}
                </option>
              ))}
            </select>
            <select value={providerId} onChange={(event) => setProviderId(event.target.value)} className="h-12 rounded-2xl border border-white/10 bg-[#11131a] px-4 text-white">
              {providers.map((provider) => (
                <option key={provider.id} value={provider.id}>
                  {provider.name}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => void handleGenerate()}
            disabled={submitting}
            className="h-12 rounded-2xl bg-lime px-5 text-sm font-semibold text-black"
          >
            {submitting ? "Starting…" : "Run mock generation"}
          </button>
        </div>
      </OSCard>

      <div className="grid gap-6">
        <OSCard title="Live Jobs" eyebrow={`${generations.length} total`}>
          <div className="space-y-3">
            {generations.slice(0, 5).map((generation) => (
              <div key={generation.id} className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-white">{generation.status}</p>
                  <p className="text-sm text-white/45">{generation.progress}%</p>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/8">
                  <div className="h-2 rounded-full bg-gradient-to-r from-lime to-magenta" style={{ width: `${generation.progress}%` }} />
                </div>
                <p className="mt-3 text-xs leading-5 text-white/45">{generation.prompt}</p>
              </div>
            ))}
          </div>
        </OSCard>

        <OSCard title="Latest Asset" eyebrow={latestAsset ? "Ingested" : "Waiting"}>
          {latestAsset ? (
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-3">
              <div className="relative h-44 w-full overflow-hidden rounded-[18px]">
                <Image src={latestAsset.previewUrl} alt={latestAsset.name} fill className="object-cover" unoptimized />
              </div>
              <p className="mt-3 text-sm font-medium text-white">{latestAsset.name}</p>
            </div>
          ) : (
            <p className="text-sm text-white/45">Run a generation to create the first asset.</p>
          )}
        </OSCard>
      </div>
    </div>
  );
}
