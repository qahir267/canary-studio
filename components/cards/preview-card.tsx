import { FloatCard } from "@/components/animations/float-card";
import { GlassPanel } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { GalleryCard } from "@/types/dashboard";

type PreviewCardProps = {
  card: GalleryCard;
  className?: string;
  delay?: number;
  rotate?: number;
};

export function PreviewCard({ card, className, delay, rotate }: PreviewCardProps) {
  return (
    <FloatCard className={className} delay={delay} rotate={rotate}>
      <GlassPanel className="rounded-[28px] p-3 shadow-card">
        <div
          className={cn(
            "h-44 rounded-[22px] bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
            card.imageClassName,
          )}
        />
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-white">{card.title}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">{card.subtitle}</p>
          </div>
          <div className="h-2 w-2 rounded-full bg-lime shadow-[0_0_16px_rgba(200,255,61,0.9)]" />
        </div>
      </GlassPanel>
    </FloatCard>
  );
}
