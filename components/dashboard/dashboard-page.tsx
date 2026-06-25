import { OSCard } from "@/components/dashboard/os-card";
import { StudioIcon } from "@/components/sidebar/studio-icon";
import { getDashboardSnapshot } from "@/services/mock/dashboard-service";
import { cn } from "@/lib/utils";

const actionAccentClassNames = {
  lime: "from-lime/25 to-transparent",
  blue: "from-cyan-400/25 to-transparent",
  magenta: "from-fuchsia-500/25 to-transparent",
  orange: "from-orange-400/25 to-transparent",
} as const;

export function DashboardPage() {
  const snapshot = getDashboardSnapshot();

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 xl:grid-cols-3">
        {snapshot.metrics.map((metric) => (
          <OSCard key={metric.label} title={metric.value} eyebrow={metric.label} className="rounded-[26px] p-4">
            <p className="text-sm text-white/45">{metric.change}</p>
          </OSCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_380px]">
        <div className="grid gap-6">
          <OSCard title="Quick Actions" eyebrow="Launch">
            <div className="grid gap-3 md:grid-cols-2">
              {snapshot.quickActions.map((action) => (
                <button
                  key={action.id}
                  className="group relative overflow-hidden rounded-[24px] border border-white/8 bg-white/[0.03] p-4 text-left transition hover:border-white/14 hover:bg-white/[0.05]"
                >
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-70 transition group-hover:opacity-100",
                      actionAccentClassNames[action.accent],
                    )}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-base font-medium text-white">{action.title}</p>
                      <span className="rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-white/38">
                        {action.shortcut}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-white/50">{action.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </OSCard>

          <OSCard title="Recent Projects" eyebrow="Workspace">
            <div className="space-y-3">
              {snapshot.recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-3 rounded-[24px] border border-white/8 bg-white/[0.03] px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{project.name}</p>
                    <p className="mt-1 text-sm text-white/45">{project.category}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-white/35">
                    <span>{project.updatedAt}</span>
                    <span>{project.collaborators} collaborators</span>
                  </div>
                </div>
              ))}
            </div>
          </OSCard>

          <div className="grid gap-6 xl:grid-cols-2">
            <OSCard title="AI Providers" eyebrow="Registry">
              <div className="space-y-3">
                {snapshot.providers.map((provider) => (
                  <div
                    key={provider.id}
                    className="flex items-center justify-between rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{provider.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">
                        {provider.capabilities.join(" · ")}
                      </p>
                    </div>
                    <span className="rounded-full border border-lime/15 bg-lime/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-lime">
                      {provider.status}
                    </span>
                  </div>
                ))}
              </div>
            </OSCard>

            <OSCard title="GPU Usage" eyebrow="Compute">
              <div className="space-y-4">
                {snapshot.gpuClusters.map((cluster) => (
                  <div key={cluster.id}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-white">{cluster.name}</span>
                      <span className="text-white/40">{cluster.usage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/6">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-lime to-magenta"
                        style={{ width: `${cluster.usage}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/35">{cluster.load}</p>
                  </div>
                ))}
              </div>
            </OSCard>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <OSCard title="Trending Models" eyebrow="Momentum">
              <div className="space-y-3">
                {snapshot.trendingModels.map((model) => (
                  <div
                    key={model.id}
                    className="flex items-center justify-between rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{model.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">
                        {model.provider} · {model.type}
                      </p>
                    </div>
                    <span className="text-sm text-lime">{model.trend}</span>
                  </div>
                ))}
              </div>
            </OSCard>

            <OSCard title="Favorite Workflows" eyebrow="Pinned">
              <div className="space-y-3">
                {snapshot.favoriteWorkflows.map((workflow) => (
                  <div
                    key={workflow.id}
                    className="rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-white">{workflow.name}</p>
                      <span className="text-xs uppercase tracking-[0.22em] text-white/35">{workflow.lastRun}</span>
                    </div>
                    <p className="mt-2 text-sm text-white/45">
                      {workflow.category} · {workflow.steps} steps
                    </p>
                  </div>
                ))}
              </div>
            </OSCard>
          </div>
        </div>

        <div className="grid gap-6">
          <OSCard title="Credits" eyebrow="Consumption">
            <div className="rounded-[26px] border border-lime/10 bg-lime/10 p-4">
              <p className="text-sm uppercase tracking-[0.24em] text-lime/80">{snapshot.creditsLedger.plan}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{snapshot.creditsLedger.remaining}</p>
              <div className="mt-4 grid gap-3 text-sm text-white/55">
                <p>{snapshot.creditsLedger.rollover}</p>
                <p>{snapshot.creditsLedger.burnRate}</p>
              </div>
            </div>
          </OSCard>

          <OSCard title="Notifications" eyebrow="Inbox">
            <div className="space-y-3">
              {snapshot.notifications.map((item) => (
                <div key={item.id} className="rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <span className="text-xs uppercase tracking-[0.22em] text-white/35">{item.time}</span>
                  </div>
                  <p className="mt-2 text-sm text-white/45">{item.description}</p>
                </div>
              ))}
            </div>
          </OSCard>

          <OSCard title="Activity Feed" eyebrow="Timeline">
            <div className="space-y-3">
              {snapshot.activityFeed.map((activity) => (
                <div
                  key={activity.id}
                  className="flex gap-3 rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3"
                >
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white/[0.05]">
                    <StudioIcon icon="spark" className="h-4 w-4 text-lime" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-white">
                      <span className="font-medium">{activity.actor}</span> {activity.action}{" "}
                      <span className="text-white/70">{activity.target}</span>
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </OSCard>
        </div>
      </div>
    </div>
  );
}
