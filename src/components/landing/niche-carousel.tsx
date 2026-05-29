"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { getAiPersonaPath } from "@/data/ai-personas";
import {
  NICHE_CAROUSEL_EASE,
  NICHE_CAROUSEL_SLIDES,
  NICHE_CAROUSEL_TRANSITION_MS,
  type NicheCarouselSlide,
} from "@/data/niche-carousel";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

type CarouselRole = "center" | "left" | "right" | "back";

/** Nudge figurines slightly lower within the stage. */
const SLIDER_OFFSET_Y = { mobile: "3%", desktop: "5%" } as const;

/** Symmetric inset inside the flex stage (top/bottom). */
const SLIDER_STAGE_INSET = "top-3 bottom-3 sm:top-4 sm:bottom-4 md:top-5 md:bottom-5";

function getRoleForIndex(imageIndex: number, activeIndex: number, count: number): CarouselRole {
  if (count === 0) return "back";
  const offset = (imageIndex - activeIndex + count) % count;
  if (offset === 0) return "center";
  if (offset === 1) return "right";
  if (offset === count - 1) return "left";
  return "back";
}

function getCarouselItemStyle(role: CarouselRole, isMobile: boolean): React.CSSProperties {
  const transition = `transform ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}, filter ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}, opacity ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}, left ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}, height ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}, bottom ${NICHE_CAROUSEL_TRANSITION_MS}ms ${NICHE_CAROUSEL_EASE}`;
  const offsetY = isMobile ? SLIDER_OFFSET_Y.mobile : SLIDER_OFFSET_Y.desktop;

  const base: React.CSSProperties = {
    position: "absolute",
    aspectRatio: "2233 / 4000",
    left: "50%",
    transform: "translateX(-50%)",
    transformOrigin: "bottom center",
    transition,
    willChange: "transform, filter, opacity",
  };

  switch (role) {
    case "center": {
      const centerScale = isMobile ? 0.96 : 1.02;
      return {
        ...base,
        transform: `translateX(-50%) translateY(${offsetY}) scale(${centerScale})`,
        filter: "none",
        opacity: 1,
        zIndex: 20,
        height: isMobile ? "min(78dvh, 94%)" : "min(82dvh, 96%)",
        bottom: "0%",
      };
    }
    case "left":
      return {
        ...base,
        transform: `translateX(-50%) translateY(${offsetY}) scale(1)`,
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? "14%" : "24%",
        height: isMobile ? "18%" : "28%",
        bottom: isMobile ? "5%" : "3%",
      };
    case "right":
      return {
        ...base,
        transform: `translateX(-50%) translateY(${offsetY}) scale(1)`,
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? "86%" : "76%",
        height: isMobile ? "18%" : "28%",
        bottom: isMobile ? "5%" : "3%",
      };
    case "back":
      return {
        ...base,
        transform: `translateX(-50%) translateY(${offsetY}) scale(1)`,
        filter: "blur(4px)",
        opacity: 1,
        zIndex: 5,
        height: isMobile ? "15%" : "24%",
        bottom: isMobile ? "5%" : "3%",
      };
  }
}

export function NicheCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 640);
    updateMobile();
    window.addEventListener("resize", updateMobile);
    return () => window.removeEventListener("resize", updateMobile);
  }, []);

  const navigate = useCallback(
    (direction: "next" | "prev") => {
      if (isAnimating) return;

      setIsAnimating(true);
      setActiveIndex((prev) => {
        const count = NICHE_CAROUSEL_SLIDES.length;
        if (count === 0) return 0;
        return direction === "next" ? (prev + 1) % count : (prev + count - 1) % count;
      });

      window.setTimeout(() => setIsAnimating(false), NICHE_CAROUSEL_TRANSITION_MS);
    },
    [isAnimating],
  );

  const activeSlide = NICHE_CAROUSEL_SLIDES[activeIndex] ?? NICHE_CAROUSEL_SLIDES[0];

  return (
    <div className="absolute inset-0">
      <div className={`absolute inset-x-0 ${SLIDER_STAGE_INSET}`} aria-hidden>
        {NICHE_CAROUSEL_SLIDES.map((slide, index) => {
          const role = getRoleForIndex(index, activeIndex, NICHE_CAROUSEL_SLIDES.length);

          return (
            <div key={`niche-slide-${index}`} style={getCarouselItemStyle(role, isMobile)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={`${slide.displayName} — ${slide.niche}`}
                draggable={false}
                className="pointer-events-none h-full w-full select-none"
                style={{
                  objectFit: "contain",
                  objectPosition: "center bottom",
                }}
              />
            </div>
          );
        })}
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 z-30 ${SECTION_INLINE_PADDING} pb-8 sm:pb-10 md:pb-12`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-ivory via-ivory/75 to-transparent sm:h-56"
          aria-hidden
        />
        <div className={`relative ${SECTION_CONTENT_SHELL}`}>
          <div className="max-w-md">
            <AiPersonaDescription
              slide={activeSlide}
              isAnimating={isAnimating}
              onPrev={() => navigate("prev")}
              onNext={() => navigate("next")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function AiPersonaDescription({
  slide,
  isAnimating,
  onPrev,
  onNext,
}: {
  slide: NicheCarouselSlide;
  isAnimating: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="relative">
      <p
        className="mb-1.5 font-display text-lg font-bold text-ink sm:mb-2 sm:text-xl md:text-[22px]"
        style={{ letterSpacing: "0.02em" }}
      >
        {slide.displayName}
      </p>
      <p className="mb-1 hidden font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-ink/55 sm:block">
        {slide.niche}
      </p>
      <p className="mb-4 hidden font-sans text-xs leading-[1.6] text-ink/75 sm:mb-5 sm:block sm:text-sm">
        {slide.bio}
      </p>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <Link
          href={getAiPersonaPath(slide.slug)}
          aria-label={`View ${slide.displayName} profile`}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[10px] font-bold tracking-[0.2em] text-studio transition-[transform,background-color] duration-200 hover:scale-[1.06] hover:bg-ink/90 sm:size-14 sm:text-[11px]"
        >
          VIEW
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous persona"
            disabled={isAnimating}
            onClick={onPrev}
            className="inline-flex size-12 items-center justify-center rounded-full border-2 border-ink/20 bg-ivory/80 text-ink backdrop-blur-sm transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-ivory disabled:opacity-60 sm:size-16"
          >
            <ArrowLeft size={26} strokeWidth={2.25} aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next persona"
            disabled={isAnimating}
            onClick={onNext}
            className="inline-flex size-12 items-center justify-center rounded-full border-2 border-ink/20 bg-ivory/80 text-ink backdrop-blur-sm transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-ivory disabled:opacity-60 sm:size-16"
          >
            <ArrowRight size={26} strokeWidth={2.25} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
