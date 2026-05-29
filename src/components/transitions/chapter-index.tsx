"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";

export interface ChapterEntry {
  id: string;
  label: string;
}

interface ChapterIndexProps {
  chapters: ChapterEntry[];
}

/**
 * Fixed bottom-left cinematic chapter index. Tracks which section's `id`
 * is closest to the viewport center and animates the label between them.
 */
export function ChapterIndex({ chapters }: ChapterIndexProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 200,
  });
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // On scroll, pick the chapter whose section is closest to viewport center.
    const updateActive = () => {
      const center = window.innerHeight / 2;
      let bestIndex = 0;
      let bestDistance = Infinity;
      chapters.forEach((chapter, index) => {
        const el = document.getElementById(chapter.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const distance = Math.abs(center - elCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      setActiveIndex(bestIndex);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [chapters]);

  if (!mounted) return null;

  const current = chapters[activeIndex];
  const total = chapters.length;
  const indexLabel = `${String(activeIndex).padStart(2, "0")} / ${String(total - 1).padStart(2, "0")}`;

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-5 z-[55] flex items-end gap-3 mix-blend-difference sm:bottom-8 sm:left-8 md:bottom-10 md:left-12 lg:left-16"
      aria-hidden
    >
      {/* Vertical progress line */}
      <div className="relative flex h-24 w-px flex-col items-center justify-end overflow-hidden bg-white/15">
        <motion.div
          className="absolute inset-x-0 top-0 origin-top bg-white"
          style={{ scaleY: lineScaleY, height: "100%" }}
        />
      </div>

      {/* Index + animated label */}
      <div className="flex flex-col gap-1 pb-1 text-white">
        <span className="font-mono text-[10px] tabular-nums opacity-60">
          {indexLabel}
        </span>
        <div className="relative h-4 overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={current?.label ?? "void"}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block font-display text-xs font-bold uppercase tracking-[0.28em]"
            >
              {current?.label ?? ""}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
