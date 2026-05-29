"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { LOADING_SCREEN_WORDS } from "@/data/loading-words";
import { dispatchPortfolioIntroComplete } from "@/lib/portfolio-intro";

interface LoadingScreenProps {
  onComplete: () => void;
}

const DURATION_MS = 2700;
const HOLD_MS = 400;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          dispatchPortfolioIntroComplete();
          onComplete();
        }, HOLD_MS);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % LOADING_SCREEN_WORDS.length);
    }, 900);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col bg-studio"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute top-8 left-5 max-w-[min(92vw,22rem)] font-sans text-xs leading-snug tracking-[0.06em] text-mocha sm:text-sm sm:left-8 md:left-12 lg:left-16"
      >
        Create Your AI Influencer
      </motion.p>

      <div className="flex flex-1 items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="font-display text-4xl text-ink/80 italic md:text-6xl lg:text-7xl"
          >
            {LOADING_SCREEN_WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="absolute right-5 bottom-24 sm:right-8 md:right-12 md:bottom-28 lg:right-16">
        <p className="font-display text-6xl text-ink tabular-nums md:text-8xl lg:text-9xl">
          {String(count).padStart(3, "0")}
        </p>
      </div>

      <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-linen/80">
        <div
          className="h-full origin-left bg-linear-to-r from-ink via-mocha to-eucalyptus"
          style={{ transform: `scaleX(${count / 100})` }}
        />
      </div>
    </motion.div>
  );
}
