import { FadeIn } from "@/components/animations/fade-in";
import { PreviewCard } from "@/components/cards/preview-card";
import { appConfig } from "@/config/app";
import { galleryCards } from "@/lib/mock/dashboard";

export function HeroSection() {
  return (
    <section className="grid gap-10 xl:grid-cols-[minmax(0,1.1fr)_420px]">
      <div className="pt-4">
        <FadeIn y={10}>
          <p className="text-sm uppercase tracking-[0.34em] text-magenta">{appConfig.eyebrow}</p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl xl:text-7xl">
            {appConfig.headline}
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/58 sm:text-lg">
            {appConfig.heroCopy}
          </p>
        </FadeIn>
      </div>

      <div className="relative hidden min-h-[380px] xl:block">
        <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-lime/6 via-transparent to-magenta/10 blur-2xl" />
        <PreviewCard card={galleryCards[0]} className="absolute left-0 top-8 w-[290px] -rotate-6" delay={0.08} rotate={-6} />
        <PreviewCard card={galleryCards[1]} className="absolute right-6 top-0 w-[260px] rotate-6" delay={0.14} rotate={6} />
        <PreviewCard card={galleryCards[2]} className="absolute bottom-0 right-20 w-[320px] -rotate-3" delay={0.2} rotate={-3} />
      </div>
    </section>
  );
}
