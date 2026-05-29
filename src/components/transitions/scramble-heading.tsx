"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*+=?/<>";

interface ScrambleHeadingProps {
  text: string;
  className?: string;
  /** Total scramble duration in ms. */
  duration?: number;
  /** Tick interval for glyph cycling in ms. */
  tick?: number;
  /** Re-trigger every time it enters view (default: once). */
  repeat?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Scrambles through random glyphs, then settles letter-by-letter into the
 * real text. Settle order is left-to-right with a small per-letter delay.
 */
export function ScrambleHeading({
  text,
  className,
  duration = 1100,
  tick = 45,
  repeat = false,
  as = "span",
}: ScrambleHeadingProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    amount: 0.4,
    once: !repeat,
  });
  const [display, setDisplay] = useState(() => scramble(text));

  useEffect(() => {
    if (!isInView) return;

    const chars = Array.from(text);
    const start = performance.now();

    const scrambleTick = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // Reveal characters sequentially.
      const revealedCount = Math.floor(progress * chars.length);
      const next = chars
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealedCount) return char;
          return randomGlyph();
        })
        .join("");
      setDisplay(next);
      if (progress >= 1) {
        setDisplay(text);
        window.clearInterval(scrambleTick);
      }
    }, tick);

    return () => window.clearInterval(scrambleTick);
  }, [duration, isInView, text, tick]);

  const Tag = as as "span";

  return (
    <Tag
      ref={ref}
      className={className}
      aria-label={text}
      style={{ display: "inline-block" }}
    >
      <span aria-hidden>{display}</span>
    </Tag>
  );
}

function randomGlyph(): string {
  return SCRAMBLE_GLYPHS.charAt(
    Math.floor(Math.random() * SCRAMBLE_GLYPHS.length),
  );
}

function scramble(text: string): string {
  return Array.from(text)
    .map((c) => (c === " " ? " " : randomGlyph()))
    .join("");
}
