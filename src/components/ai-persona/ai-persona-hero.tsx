import { ChevronDown } from "lucide-react";

import type { AiPersonaDetail } from "@/data/ai-personas";

interface AiPersonaHeroProps {
  persona: AiPersonaDetail;
}

export function AiPersonaHero({ persona }: AiPersonaHeroProps) {
  return (
    <section className="relative h-[min(88svh,920px)] min-h-[560px] w-full shrink-0 overflow-hidden bg-black sm:min-h-[640px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={persona.heroImageSrc}
        alt={persona.displayName}
        fetchPriority="high"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 38%" }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/10"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-16 pt-24 sm:px-8 sm:pb-20 md:px-10 md:pb-24 lg:px-14">
        <div className="max-w-xl">
          <h1 className="font-display text-[clamp(2.5rem,9vw,5.5rem)] font-bold leading-[0.92] tracking-[0.02em] text-white uppercase">
            {persona.displayName}
          </h1>
          <p className="mt-2 font-mono text-sm tracking-wide text-[#e879b6] sm:text-base">
            {persona.handle}
          </p>
          <p className="mt-5 max-w-md font-sans text-[13px] leading-[1.65] text-white/88 sm:text-sm sm:leading-[1.7]">
            {persona.bio}
          </p>
        </div>
      </div>

      <a
        href="#persona-gallery"
        aria-label="Scroll to gallery"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/75 transition-opacity hover:text-white"
      >
        <ChevronDown size={22} strokeWidth={1.75} aria-hidden />
      </a>
    </section>
  );
}
