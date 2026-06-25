import { ExploreCard } from "@/components/cards/explore-card";
import { exploreStyles } from "@/lib/mock/dashboard";

export function ExploreGrid() {
  return (
    <section className="mt-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-magenta">Explore Popular</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Dial into established visual worlds</h3>
        </div>
        <p className="max-w-md text-sm text-white/45">
          Curated looks tuned for fast ideation, product moodboards, and pitch-ready story frames.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {exploreStyles.map((style, index) => (
          <ExploreCard key={style.title} style={style} index={index} />
        ))}
      </div>
    </section>
  );
}
