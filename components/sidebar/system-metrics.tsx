import { FadeIn } from "@/components/animations/fade-in";
import { MetricCard } from "@/components/cards/metric-card";
import { GlassPanel } from "@/components/ui";
import { heroStats } from "@/lib/mock/dashboard";

export function SystemMetrics() {
  return (
    <FadeIn delay={0.12} className="grid">
      <GlassPanel className="rounded-[30px] p-5">
        <p className="text-sm uppercase tracking-[0.28em] text-white/45">Realtime System</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {heroStats.map((stat) => (
            <MetricCard key={stat.label} stat={stat} />
          ))}
        </div>
      </GlassPanel>
    </FadeIn>
  );
}
