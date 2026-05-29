"use client";

import { RevealInView } from "@/components/ui/reveal-in-view";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { NicheCarousel } from "@/components/landing/niche-carousel";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

export function NicheSection() {
  return (
    <section
      id="niche"
      className="relative flex h-dvh min-h-dvh max-h-dvh flex-col overflow-hidden bg-ivory"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,var(--linen)_0%,transparent_45%),radial-gradient(circle_at_85%_10%,var(--eucalyptus)_0%,transparent_40%)] opacity-40"
      />

      <header
        className={`relative z-20 shrink-0 ${SECTION_INLINE_PADDING} pt-16 sm:pt-18 md:pt-20`}
      >
        <div className={SECTION_CONTENT_SHELL}>
          <RevealInView margin="-80px" y={16}>
            <SectionEyebrow className="tracking-[0.35em] text-mocha">Niche</SectionEyebrow>
          </RevealInView>

          <RevealInView margin="-60px" y={20}>
            <h2 className="mt-2 w-full font-display text-[clamp(1.65rem,4.2vw,3rem)] font-bold leading-[0.92] tracking-[-0.03em] text-ink sm:mt-2.5 lg:whitespace-nowrap">
              AI niches we have already generated.
            </h2>
            <p className="mt-1.5 w-full max-w-none font-sans text-xs leading-relaxed text-ink/75 sm:text-sm">
              Browse the AI twins we&apos;ve already built—each niche is a ready-to-deploy persona
              for your next campaign.
            </p>
          </RevealInView>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <NicheCarousel />
      </div>
    </section>
  );
}
