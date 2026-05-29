"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface InkInvasionProps {
  /** Chapter number to display in the middle of the transition. */
  chapterNumber?: string;
  /** Chapter label rendered next to the number. */
  chapterLabel?: string;
  /** Word that bleeds in big letters as the ink takes over. */
  whisperWord?: string;
}

/**
 * The flagship Clone → Master transition: a 200vh sticky "tunnel" where a
 * liquid black SVG floods up from the bottom, a giant chapter marker drifts
 * past, and the next section is revealed once the ink has fully consumed
 * the viewport.
 */
export function InkInvasion({
  chapterNumber = "02",
  chapterLabel = "MASTERY",
  whisperWord = "MASTER",
}: InkInvasionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Wave height: 100 = off-screen below, -10 = fully covered + crest above frame.
  const waveHeight = useTransform(scrollYProgress, [0.15, 0.7], [100, -10]);
  const waveCrest = useTransform(
    scrollYProgress,
    [0.15, 0.45, 0.7],
    [0, 14, 0],
  );

  // Chapter marker: enters as ink rises, slides up & out as section completes.
  const chapterY = useTransform(scrollYProgress, [0.3, 0.55, 0.85], [120, 0, -120]);
  const chapterOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.45, 0.7, 0.85],
    [0, 1, 1, 0],
  );

  // Whisper word: huge ghost text that drifts horizontally behind the chapter marker.
  const whisperX = useTransform(scrollYProgress, [0.2, 0.8], ["12%", "-32%"]);
  const whisperOpacity = useTransform(
    scrollYProgress,
    [0.35, 0.55, 0.75],
    [0, 0.06, 0],
  );

  // Outgoing Clone section: subtle parallax + scale-down as you leave.
  const outgoingY = useTransform(scrollYProgress, [0, 0.4], ["0%", "-10%"]);
  const outgoingScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.96]);
  const outgoingOpacity = useTransform(scrollYProgress, [0.2, 0.45], [1, 0]);

  // Top edge label fade
  const labelOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 0]);

  // Bottom progress line
  const lineScaleX = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);
  const lineOpacity = useTransform(scrollYProgress, [0.15, 0.45, 0.85], [0, 1, 0]);

  // Path mask for the rising ink — animates the d-attribute via useTransform.
  const pathD = useTransform([waveHeight, waveCrest], (latest) => {
    const [h, crest] = latest as [number, number];
    const c1 = h - crest;
    const c2 = h + crest;
    return `M 0 100 L 0 ${h} C 33 ${c1}, 66 ${c2}, 100 ${h} L 100 100 Z`;
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-[200vh]"
      style={{ background: "var(--studio)" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Outgoing Clone section bleed — a backdrop tint that reads as "exit". */}
        <motion.div
          className="absolute inset-0 bg-studio"
          style={{ y: outgoingY, scale: outgoingScale, opacity: outgoingOpacity }}
        />

        {/* Rising ink: SVG path morph from below */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <motion.path d={pathD} fill="var(--hero-black)" />
        </svg>

        {/* Whisper word — huge ghost text behind the marker */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center"
          style={{ opacity: whisperOpacity }}
        >
          <motion.span
            style={{ x: whisperX }}
            className="block whitespace-nowrap font-display font-bold uppercase text-studio"
          >
            <span
              style={{
                fontSize: "min(22vw, 320px)",
                letterSpacing: "-0.04em",
                lineHeight: 0.85,
                display: "inline-block",
              }}
            >
              {whisperWord} · {whisperWord} · {whisperWord}
            </span>
          </motion.span>
        </motion.div>

        {/* Chapter marker — the cinematic anchor */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ y: chapterY, opacity: chapterOpacity }}
        >
          <div className="flex items-baseline gap-6 px-6 text-studio">
            <span
              className="font-display font-bold tabular-nums leading-none"
              style={{
                fontSize: "clamp(120px, 28vw, 480px)",
                letterSpacing: "-0.06em",
              }}
            >
              {chapterNumber}
            </span>
            <div className="flex flex-col gap-2 self-end pb-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-studio/50">
                Chapter
              </span>
              <span
                className="font-display font-bold uppercase leading-none"
                style={{
                  fontSize: "clamp(20px, 3vw, 44px)",
                  letterSpacing: "-0.01em",
                }}
              >
                {chapterLabel}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Top edge marker — appears at start of transition */}
        <motion.div
          className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-6 sm:px-8 md:px-12 lg:px-16"
          style={{ opacity: labelOpacity }}
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-ink/40">
            ↓ Scroll into mastery
          </span>
          <span className="font-mono text-[10px] tabular-nums text-ink/40">
            // 002
          </span>
        </motion.div>

        {/* Bottom edge — thin progress line that fills as ink rises */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-studio/30"
          style={{ scaleX: lineScaleX, opacity: lineOpacity }}
        />
      </div>
    </div>
  );
}
