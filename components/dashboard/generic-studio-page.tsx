import { OSCard } from "@/components/dashboard/os-card";
import { StudioPageHeader } from "@/components/dashboard/studio-page-header";
import { genericPageSections } from "@/lib/mock/studio";
import { studioRoutes } from "@/config/navigation";

type GenericStudioPageProps = {
  routeId: keyof typeof genericPageSections;
};

export function GenericStudioPage({ routeId }: GenericStudioPageProps) {
  const route = studioRoutes.find((item) => item.id === routeId);
  const sections = genericPageSections[routeId];

  if (!route) {
    return null;
  }

  return (
    <div className="grid gap-6">
      <StudioPageHeader eyebrow={route.label} title={route.label} description={route.description} />

      <div className="grid gap-6 xl:grid-cols-3">
        {sections.map((section) => (
          <OSCard key={section.id} title={section.title} eyebrow={section.meta}>
            <p className="text-sm leading-7 text-white/50">{section.body}</p>
          </OSCard>
        ))}
      </div>

      <OSCard title="Execution Surface" eyebrow="Preview">
        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[26px] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(200,255,61,0.15),transparent_30%),rgba(255,255,255,0.03)] p-5">
            <p className="text-sm font-medium text-white">Production-ready module shell</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
              This page is already isolated behind typed config, mock data, and reusable shell
              primitives. API integrations can land later without changing the navigation or
              rendering contract.
            </p>
          </div>
          <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5">
            <p className="text-sm font-medium text-white">Suggested next layer</p>
            <ul className="mt-3 space-y-3 text-sm text-white/50">
              <li>Connect provider-specific generation flows</li>
              <li>Add persisted history, jobs, and review states</li>
              <li>Introduce feature-local stores and server actions</li>
            </ul>
          </div>
        </div>
      </OSCard>
    </div>
  );
}
