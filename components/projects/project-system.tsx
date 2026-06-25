"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { OSCard } from "@/components/dashboard/os-card";

type ProjectItem = {
  id: string;
  name: string;
  description: string | null;
  notes: string;
  lastPrompt: string | null;
  folder: string;
  status: "active" | "archived" | "template";
  updatedAt: string;
};

type ProjectWorkspace = {
  project: ProjectItem;
  assets: Array<{ id: string; name: string; providerId: string; folder: string }>;
  generations: Array<{ id: string; prompt: string; progress: number; status: string }>;
  workflows: Array<{ id: string; name: string; isFavorite: boolean }>;
  versions: Array<{ id: string; versionLabel: string; createdAt: string }>;
  chats: Array<{ id: string; role: string; content: string; createdAt: string }>;
  exports: Array<{ id: string; destination: string; createdAt: string }>;
};

export function ProjectSystem() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [workspace, setWorkspace] = useState<ProjectWorkspace | null>(null);
  const [notes, setNotes] = useState("");
  const [draftName, setDraftName] = useState("");
  const [draftDescription, setDraftDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadProjects(preferredId?: string) {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/projects", { cache: "no-store" });
      const data = (await response.json()) as { projects: ProjectItem[]; error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to load projects.");
      }

      setProjects(data.projects);
      const nextSelectedId = preferredId ?? selectedId ?? data.projects[0]?.id ?? "";
      setSelectedId(nextSelectedId);

      if (nextSelectedId) {
        await loadWorkspace(nextSelectedId);
      } else {
        setWorkspace(null);
      }
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load projects.");
    } finally {
      setLoading(false);
    }
  }

  async function loadWorkspace(projectId: string) {
    const response = await fetch(`/api/projects/${projectId}`, { cache: "no-store" });
    const data = (await response.json()) as ProjectWorkspace & { error?: string };

    if (!response.ok) {
      throw new Error(data.error ?? "Unable to load project workspace.");
    }

    setWorkspace(data);
    setNotes(data.project.notes);
  }

  useEffect(() => {
    void loadProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedId || !workspace || notes === workspace.project.notes) {
      return;
    }

    const timer = window.setTimeout(async () => {
      setSaving(true);
      await fetch(`/api/projects/${selectedId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "autosave", notes }),
      });
      setSaving(false);
    }, 700);

    return () => window.clearTimeout(timer);
  }, [notes, selectedId, workspace]);

  async function createProject(template = false) {
    if (!draftName.trim()) {
      setError("Project name is required.");
      return;
    }

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: draftName,
        description: draftDescription,
        folder: "Inbox",
        template,
      }),
    });

    const data = (await response.json()) as { project?: ProjectItem; error?: string };
    if (!response.ok || !data.project) {
      setError(data.error ?? "Unable to create project.");
      return;
    }

    setDraftName("");
    setDraftDescription("");
    await loadProjects(data.project.id);
  }

  async function runProjectAction(action: "duplicate" | "archive") {
    if (!workspace) {
      return;
    }

    await fetch(`/api/projects/${workspace.project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });

    await loadProjects(action === "archive" ? undefined : workspace.project.id);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
      <div className="grid gap-6">
        <OSCard title="Projects" eyebrow={loading ? "Loading" : `${projects.length} active`} className="p-4">
          <div className="space-y-3">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedId(project.id);
                  void loadWorkspace(project.id);
                }}
                className="w-full rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3 text-left"
              >
                <p className="text-sm font-medium text-white">{project.name}</p>
                <p className="mt-2 text-xs text-white/45">{project.description ?? "No description yet"}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/28">
                  {project.folder} · {project.status}
                </p>
              </button>
            ))}
          </div>
        </OSCard>

        <OSCard title="Create Project" eyebrow="Templates + duplication" className="p-4">
          <div className="space-y-3">
            <input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              placeholder="Project name"
              className="h-12 w-full rounded-2xl border border-white/10 bg-black/10 px-4 text-white outline-none"
            />
            <textarea
              value={draftDescription}
              onChange={(event) => setDraftDescription(event.target.value)}
              placeholder="Project description"
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-black/10 p-4 text-white outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void createProject(false)} variant="primary">
                New project
              </Button>
              <Button onClick={() => void createProject(true)} variant="secondary">
                Save as template
              </Button>
            </div>
          </div>
        </OSCard>
      </div>

      <div className="grid gap-6">
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}

        <OSCard
          title={workspace?.project.name ?? "Select a project"}
          eyebrow={workspace ? `${workspace.project.folder} workspace` : "Workspace"}
          className="p-5"
          action={
            workspace ? (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => void runProjectAction("duplicate")} variant="secondary" size="sm">
                  Duplicate
                </Button>
                <Button onClick={() => void runProjectAction("archive")} variant="secondary" size="sm">
                  Archive
                </Button>
              </div>
            ) : null
          }
        >
          {!workspace ? (
            <p className="text-sm text-white/45">Select a project to inspect its prompts, assets, versions, and notes.</p>
          ) : (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
              <div className="grid gap-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Latest prompt</p>
                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {workspace.project.lastPrompt ?? "No prompt has been executed yet."}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Autosave</p>
                    <p className="mt-3 text-sm text-white/55">
                      {saving ? "Saving notes..." : "All project notes are up to date."}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Workflows</p>
                    <div className="mt-3 space-y-2">
                      {workspace.workflows.map((workflow) => (
                        <p key={workflow.id} className="text-sm text-white/55">
                          {workflow.name} {workflow.isFavorite ? "• favorite" : ""}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Versions</p>
                    <div className="mt-3 space-y-2">
                      {workspace.versions.map((version) => (
                        <p key={version.id} className="text-sm text-white/55">
                          {version.versionLabel} · {new Date(version.createdAt).toLocaleString()}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Assets</p>
                    <div className="mt-3 space-y-2">
                      {workspace.assets.map((asset) => (
                        <p key={asset.id} className="text-sm text-white/55">
                          {asset.name} · {asset.providerId} · {asset.folder}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Exports</p>
                    <div className="mt-3 space-y-2">
                      {workspace.exports.map((item) => (
                        <p key={item.id} className="text-sm text-white/55">
                          {item.destination} · {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Project notes</p>
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    rows={12}
                    className="mt-3 w-full resize-none rounded-2xl border border-white/8 bg-black/10 p-4 text-sm leading-7 text-white outline-none"
                  />
                </div>

                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Chat history</p>
                  <div className="mt-3 space-y-3">
                    {workspace.chats.map((chat) => (
                      <div key={chat.id} className="rounded-2xl border border-white/8 bg-black/10 p-3">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-white/28">{chat.role}</p>
                        <p className="mt-2 text-sm leading-6 text-white/60">{chat.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/32">Recent jobs</p>
                  <div className="mt-3 space-y-2">
                    {workspace.generations.map((generation) => (
                      <p key={generation.id} className="text-sm text-white/55">
                        {generation.status} · {generation.progress}% · {generation.prompt}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </OSCard>
      </div>
    </div>
  );
}
