import { FadeIn } from "@/components/animations/fade-in";
import { RecentOutputCard } from "@/components/cards/recent-output-card";
import { GlassPanel } from "@/components/ui";
import { galleryCards } from "@/lib/mock/dashboard";

export function RecentOutput() {
  return (
    <FadeIn delay={0.18} className="grid">
      <GlassPanel className="rounded-[30px] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Recent Output</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Floating previews</h3>
          </div>
          <div className="rounded-full border border-lime/25 bg-lime/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-lime">
            Live
          </div>
        </div>
        <div className="grid gap-3">
          {galleryCards.map((card) => (
            <RecentOutputCard key={card.title} card={card} />
          ))}
        </div>
      </GlassPanel>
    </FadeIn>
  );
}
