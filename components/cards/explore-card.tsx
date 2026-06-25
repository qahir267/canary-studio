import { FadeIn } from "@/components/animations/fade-in";
import { GlassPanel } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ExploreStyle } from "@/types/dashboard";

type ExploreCardProps = {
  style: ExploreStyle;
  index: number;
};

export function ExploreCard({ style, index }: ExploreCardProps) {
  return (
    <FadeIn delay={0.05 * index}>
      <GlassPanel className="group relative overflow-hidden rounded-[26px] p-4 transition duration-300 hover:-translate-y-1">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-70 transition duration-300 group-hover:opacity-100",
            style.gradientClassName,
          )}
        />
        <div className="relative">
          <div className="mb-12 h-24 rounded-[20px] bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
          <p className="text-lg font-medium text-white">{style.title}</p>
          <p className="mt-2 text-sm text-white/45">{style.description}</p>
        </div>
      </GlassPanel>
    </FadeIn>
  );
}
