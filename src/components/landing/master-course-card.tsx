"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import Link from "next/link";

import { EASE_OUT_EXPO } from "@/lib/motion-timing";
import { getMasterCoursePath, type MasterCourseDetail } from "@/data/master-courses";

interface MasterCourseCardProps {
  course: MasterCourseDetail;
  motionIndex: number;
}

export function MasterCourseCard({ course, motionIndex }: MasterCourseCardProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay: 0.05 + motionIndex * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      className="group relative w-[76vw] shrink-0 overflow-hidden rounded-2xl bg-ink sm:w-[52vw] md:w-[36vw] lg:w-[27vw]"
    >
      <div className="relative flex h-[58vh] min-h-[380px] max-h-[620px] items-center justify-center bg-studio/12 sm:h-auto sm:min-h-0 sm:max-h-none sm:aspect-4/5">
        <div className="absolute inset-0 rounded-2xl border border-studio/20" aria-hidden />
        <div className="flex flex-col items-center gap-3 text-studio/40">
          <ImageIcon className="size-7" aria-hidden />
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em]">
            Course Preview
          </span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/95 via-ink/68 to-transparent px-6 pb-0 pt-32 transition-all duration-300 md:pt-36 md:group-hover:pb-5">
        <p className="inline-flex w-fit items-center rounded-full border border-studio/40 bg-studio px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
          {course.subtitle}
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold leading-none tracking-tight text-studio sm:text-4xl">
          {course.title}
        </h3>
        <p className="mt-3 max-w-[36ch] font-sans text-sm leading-relaxed text-studio/80 transition-all duration-300 md:max-h-0 md:translate-y-2 md:overflow-hidden md:opacity-0 md:group-hover:max-h-24 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {course.blurb}
        </p>
        <Link
          href={getMasterCoursePath(course.slug)}
          className="mt-4 inline-flex items-center rounded-full border border-studio/45 bg-studio px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-all duration-300 md:max-h-0 md:translate-y-2 md:overflow-hidden md:py-0 md:opacity-0 md:group-hover:max-h-12 md:group-hover:translate-y-0 md:group-hover:py-2 md:group-hover:opacity-100"
        >
          Learn More
        </Link>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 border-2 border-transparent" />
    </motion.li>
  );
}
