import { cn } from "@/lib/utils";
import type { GalleryCard } from "@/types/dashboard";

type RecentOutputCardProps = {
  card: GalleryCard;
};

export function RecentOutputCard({ card }: RecentOutputCardProps) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/20 p-3">
      <div className={cn("h-28 rounded-[18px] bg-gradient-to-br", card.imageClassName)} />
      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-white">{card.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">{card.subtitle}</p>
        </div>
        <div className={cn("h-10 w-10 rounded-full bg-gradient-to-br", card.accentClassName)} />
      </div>
    </div>
  );
}
