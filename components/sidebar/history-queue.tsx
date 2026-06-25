import { FadeIn } from "@/components/animations/fade-in";
import { HistoryCard } from "@/components/cards/history-card";
import { GlassPanel } from "@/components/ui";
import { historyItems } from "@/lib/mock/dashboard";

export function HistoryQueue() {
  return (
    <FadeIn delay={0.24} className="grid">
      <GlassPanel className="rounded-[30px] p-5">
        <p className="text-sm uppercase tracking-[0.28em] text-white/45">History Queue</p>
        <div className="mt-4 space-y-3">
          {historyItems.map((item) => (
            <HistoryCard key={item.title} item={item} />
          ))}
        </div>
      </GlassPanel>
    </FadeIn>
  );
}
