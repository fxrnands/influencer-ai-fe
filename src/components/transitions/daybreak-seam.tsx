"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface DaybreakSeamProps {
  /** Eyebrow label that fades in at the seam. */
  eyebrow?: string;
  /** Display word that hugs the horizon — the next chapter's promise. */
  word?: string;
}

/**
 * Master → Niche transition: an asymmetric "horizon" rises from the
 * bottom-right, sweeping diagonally to reveal the light section beneath
 * the dark one. A thin glowing seam traces the cut.
 */
export function DaybreakSeam({
  eyebrow = "CHAPTER 03",
  word = "NICHES",
}: DaybreakSeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Asymmetric horizon: right side rises faster than left for a sweep feel.
  const heightLeft = useTransform(scrollYProgress, [0.1, 0.85], [110, -15]);
  const heightRight = useTransform(scrollYProgress, [0.05, 0.7], [110, -25]);
  const crest = useTransform(scrollYProgress, [0.1, 0.45, 0.8], [0, 6, 0]);

  // Glow gradient hugs the seam — fades as the cut completes.
  const glowOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.3, 0.65, 0.85],
    [0, 1, 1, 0],
  );

  // Eyebrow + word: rise from below as the daybreak completes.
  const wordY = useTransform(scrollYProgress, [0.35, 0.75], ["60%", "0%"]);
  const wordOpacity = useTransform(
    scrollYProgress,
    [0.4, 0.65, 0.9],
    [0, 1, 0.4],
  );

  const eyebrowOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.85, 1],
    [0, 1, 1, 0],
  );

  // Ink path — the dark expanse that gets cut away from the bottom.
  const inkPath = useTransform(
    [heightLeft, heightRight, crest],
    (latest) => {
      const [hL, hR, c] = latest as [number, number, number];
      const c1 = Math.min(hL, hR) - c;
      const c2 = Math.max(hL, hR) + c * 0.5;
      // The path covers the TOP of the viewport. As scroll progresses, both
      // edges descend (lower y values), shrinking the dark region.
      return `M 0 0 L 100 0 L 100 ${hR} C 66 ${c2}, 33 ${c1}, 0 ${hL} Z`;
    },
  );

  // Seam line path — traces the cutting edge.
  const seamPath = useTransform(
    [heightLeft, heightRight, crest],
    (latest) => {
      const [hL, hR, c] = latest as [number, number, number];
      const c1 = Math.min(hL, hR) - c;
      const c2 = Math.max(hL, hR) + c * 0.5;
      return `M 0 ${hL} C 33 ${c1}, 66 ${c2}, 100 ${hR}`;
    },
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-[180vh]"
      style={{ background: "var(--ivory)" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Underlying ivory — what's revealed as the ink retreats */}
        <div
          aria-hidden
          className="absolute inset-0 bg-ivory"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 60%, var(--linen) 0%, transparent 45%), radial-gradient(circle at 20% 80%, color-mix(in srgb, var(--eucalyptus) 18%, transparent) 0%, transparent 40%)",
          }}
        />

        {/* Rising word that the ink will reveal */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center px-6"
          style={{ y: wordY, opacity: wordOpacity }}
        >
          <span
            className="font-display font-bold uppercase text-ink"
            style={{
              fontSize: "clamp(80px, 18vw, 280px)",
              letterSpacing: "-0.05em",
              lineHeight: 0.85,
            }}
          >
            {word}
          </span>
        </motion.div>

        {/* The ink mask that recedes */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <motion.path d={inkPath} fill="var(--hero-black)" />
        </svg>

        {/* Glowing seam — a thin curve tracing the cut */}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full mix-blend-screen"
          style={{ opacity: glowOpacity }}
        >
          <defs>
            <linearGradient id="seam-glow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--lime)" stopOpacity="0" />
              <stop offset="35%" stopColor="var(--lime)" stopOpacity="1" />
              <stop offset="65%" stopColor="var(--eucalyptus)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--eucalyptus)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={seamPath}
            stroke="url(#seam-glow)"
            strokeWidth="0.4"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>

        {/* Eyebrow tag — anchored at top-right */}
        <motion.div
          className="absolute top-6 right-5 flex items-center gap-3 sm:right-8 md:top-10 md:right-12 lg:right-16"
          style={{ opacity: eyebrowOpacity }}
        >
          <span className="h-px w-12 bg-studio/60" />
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-studio/80">
            {eyebrow}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
