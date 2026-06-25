import type { HeroStat } from "@/types/dashboard";

type MetricCardProps = {
  stat: HeroStat;
};

export function MetricCard({ stat }: MetricCardProps) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/20 p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-white/35">{stat.label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
    </div>
  );
}
