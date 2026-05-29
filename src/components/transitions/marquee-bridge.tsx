"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { useRef } from "react";

interface MarqueeBridgeProps {
  items: string[];
  /** Base scroll speed in px per frame (60fps). Negative reverses direction. */
  baseVelocity?: number;
  /** Tailwind class for background. */
  bgClassName?: string;
  /** Tailwind class for text. */
  textClassName?: string;
  /** Optional vertical padding class. */
  paddingClassName?: string;
}

/**
 * Horizontal marquee that couples to scroll velocity — speeds up and even
 * reverses when the user flicks. Classic Locomotive-style kinetic band.
 */
export function MarqueeBridge({
  items,
  baseVelocity = 1.5,
  bgClassName = "bg-ivory",
  textClassName = "text-ink",
  paddingClassName = "py-6 sm:py-8",
}: MarqueeBridgeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);

  // Wrap around -25% / -75% — the track is duplicated 4x so this loops seamlessly.
  const x = useTransform(baseX, (v) => `${wrap(-25, -75, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 16.6);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  // Quadruple the items so wrap(-25, -75, x) gives an infinite loop.
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden
      className={`relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-ink/8 ${bgClassName} ${paddingClassName}`}
    >
      <motion.div
        style={{ x }}
        className={`flex w-max items-center gap-12 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-[-0.01em] sm:text-3xl md:text-5xl lg:text-6xl ${textClassName}`}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-12">
            <span>{item}</span>
            <span
              className="size-2 rounded-full bg-current opacity-50"
              aria-hidden
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
