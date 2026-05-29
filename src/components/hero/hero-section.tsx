"use client";

import { useEffect, useRef, useState } from "react";

import { useHeroVideoScrub } from "@/hooks/use-hero-video-scrub";
import { useIntroComplete } from "@/hooks/use-intro-complete";
import { MEDIA_CLOSE_UP_AVATAR, MEDIA_HERO_VIDEO } from "@/data/media";

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isIntroDone = useIntroComplete();
  const [reducedMotion, setReducedMotion] = useState(false);

  const useScrollScrub = isIntroDone && !reducedMotion;

  const { scrubDistancePx, scrubActive } = useHeroVideoScrub({
    sectionRef,
    videoRef,
    enabled: useScrollScrub,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(motionQuery.matches);
    sync();
    motionQuery.addEventListener("change", sync);
    return () => motionQuery.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || scrubActive) return;

    if (reducedMotion) {
      void video.play().catch(() => undefined);
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [scrubActive, reducedMotion]);

  const sectionHeight =
    scrubActive && scrubDistancePx !== null
      ? `calc(100dvh + ${scrubDistancePx}px)`
      : "100dvh";

  return (
    <section
      ref={sectionRef}
      aria-label="Hero section"
      className="relative w-full bg-ivory font-sans"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <video
          ref={videoRef}
          src={MEDIA_HERO_VIDEO}
          poster={MEDIA_CLOSE_UP_AVATAR}
          muted
          playsInline
          preload="auto"
          autoPlay={reducedMotion}
          loop={reducedMotion}
          disablePictureInPicture
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover will-change-[contents] [transform:translateZ(0)]"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/35"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: GRAIN_SVG,
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
          }}
        />
      </div>
    </section>
  );
}
