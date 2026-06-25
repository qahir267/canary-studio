import type { HistoryItem } from "@/types/dashboard";

type HistoryCardProps = {
  item: HistoryItem;
};

export function HistoryCard({ item }: HistoryCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-black/20 px-4 py-3">
      <div>
        <p className="text-sm text-white">{item.title}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">{item.time}</p>
      </div>
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65">
        {item.status}
      </span>
    </div>
  );
}
