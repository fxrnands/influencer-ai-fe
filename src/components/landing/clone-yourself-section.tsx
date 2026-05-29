"use client";

import { motion } from "framer-motion";

import { AnimatedTitle } from "@/components/ui/animated-title";
import { RevealInView } from "@/components/ui/reveal-in-view";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { CLONE_ABOUT_PARAGRAPHS, CLONE_PLATFORM_STATS } from "@/data/clone-about";
import { EASE_OUT_EXPO } from "@/lib/motion-timing";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

export function CloneYourselfSection() {
  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-studio py-28 sm:py-36 md:py-44 ${SECTION_INLINE_PADDING}`}
    >
      <div className={`relative ${SECTION_CONTENT_SHELL}`}>
        <RevealInView margin="-80px" y={16}>
          <SectionEyebrow className="tracking-[0.35em] text-mocha">About the platform</SectionEyebrow>
        </RevealInView>

        <h2 className="mt-8  font-display text-4xl font-bold leading-[0.92] tracking-[-0.03em] text-ink md:text-5xl lg:text-6xl">
          <AnimatedTitle text="Clone yourself with Influencer.AI" className="block" />
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT_EXPO }}
          className="mt-10 h-px max-w-md origin-left bg-linear-to-r from-ink via-mocha to-transparent"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-12">
          {CLONE_ABOUT_PARAGRAPHS.map((text, i) => (
            <motion.p
              key={text}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: 0.12 * i,
                ease: EASE_OUT_EXPO,
              }}
              className={
                i === 0
                  ? "font-sans text-lg leading-relaxed text-ink/90 md:col-span-7 md:text-xl"
                  : "font-sans text-base leading-relaxed text-ink/75 md:col-span-5 md:col-start-8 md:text-lg"
              }
            >
              {text}
            </motion.p>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-4 border border-linen/80 bg-ivory/60 px-5 py-5 backdrop-blur-sm sm:px-6 md:gap-8 md:px-8 md:py-6">
          {CLONE_PLATFORM_STATS.map((item) => (
            <div key={item.label} className="min-w-[140px] flex-1">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-mocha">
                {item.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink md:text-xl">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
