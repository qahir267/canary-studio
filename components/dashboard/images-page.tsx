import { ExploreGrid } from "@/components/dashboard/explore-grid";
import { HeroSection } from "@/components/dashboard/hero-section";
import { PromptComposer } from "@/components/generators/prompt-composer";

export function ImagesPage() {
  return (
    <div className="grid gap-8">
      <HeroSection />
      <PromptComposer />
      <ExploreGrid />
    </div>
  );
}
