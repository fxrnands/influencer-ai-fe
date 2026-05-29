"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

import { EASE_OUT_EXPO } from "@/lib/motion-timing";

interface RevealInViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  margin?: string;
  y?: number;
  duration?: number;
}

export function RevealInView({
  children,
  className,
  delay = 0,
  margin = "-80px",
  y = 28,
  duration = 0.55,
}: RevealInViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
