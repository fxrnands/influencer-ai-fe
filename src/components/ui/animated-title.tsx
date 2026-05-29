"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

import { EASE_OUT_EXPO } from "@/lib/motion-timing";

interface AnimatedTitleProps {
  text: string;
  className?: string;
}

export function AnimatedTitle({ text, className }: AnimatedTitleProps) {
  const containerVariants = useMemo(
    () => ({
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.022,
          delayChildren: 0.02,
        },
      },
    }),
    [],
  );

  const charVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: "110%", rotate: 7 },
      visible: {
        opacity: 1,
        y: "0%",
        rotate: 0,
        transition: {
          duration: 0.55,
          ease: EASE_OUT_EXPO,
        },
      },
    }),
    [],
  );

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.65 }}
      variants={containerVariants}
      className={className}
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <span key={`${char}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span variants={charVariants} className="inline-block">
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
