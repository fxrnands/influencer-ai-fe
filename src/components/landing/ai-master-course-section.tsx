"use client";

import { motion } from "framer-motion";

import { MasterCourseCard } from "@/components/landing/master-course-card";
import { AnimatedTitle } from "@/components/ui/animated-title";
import { CarouselNavButtons } from "@/components/ui/carousel-nav-buttons";
import { RevealInView } from "@/components/ui/reveal-in-view";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { MASTER_COURSES } from "@/data/master-courses";
import { useHorizontalCarousel } from "@/hooks/use-horizontal-carousel";
import { EASE_OUT_EXPO } from "@/lib/motion-timing";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

export function AiMasterCourseSection() {
  const { listRef, scrollByItem, isPrevDisabled, isNextDisabled } = useHorizontalCarousel();

  return (
    <section
      id="courses"
      className={`relative overflow-hidden bg-ink py-20 sm:py-24 md:py-28 ${SECTION_INLINE_PADDING}`}
    >
      <div className={`relative ${SECTION_CONTENT_SHELL}`}>
        <RevealInView margin="-100px" className="relative flex flex-col gap-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionEyebrow className="tracking-[0.32em] text-studio/60">AI Master Course</SectionEyebrow>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[0.92] tracking-[-0.03em] text-studio sm:text-5xl md:text-6xl">
                <AnimatedTitle text="Master AI. Ship Faster." className="block" />
              </h2>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-studio/75 md:text-lg">
                Productized training for creators and teams building high-converting AI content.
              </p>
            </div>

            <CarouselNavButtons
              prevLabel="Previous course"
              nextLabel="Next course"
              prevDisabled={isPrevDisabled}
              nextDisabled={isNextDisabled}
              onPrev={() => scrollByItem("prev")}
              onNext={() => scrollByItem("next")}
            />
          </div>
        </RevealInView>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="relative left-1/2 mt-10 w-screen -translate-x-1/2 overflow-hidden"
      >
        <ul
          ref={listRef}
          className="flex items-stretch gap-4 overflow-hidden overscroll-x-contain overscroll-y-none px-5 sm:gap-5 sm:px-8 md:gap-6 md:px-12 lg:px-16"
        >
          {MASTER_COURSES.map((course, index) => (
            <MasterCourseCard key={course.slug} course={course} motionIndex={index} />
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
