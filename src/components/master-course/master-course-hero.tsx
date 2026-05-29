import { ChevronDown } from "lucide-react";

import { CourseImagePlaceholder } from "@/components/master-course/course-image-placeholder";
import type { MasterCourseDetail } from "@/data/master-courses";

interface MasterCourseHeroProps {
  course: MasterCourseDetail;
}

export function MasterCourseHero({ course }: MasterCourseHeroProps) {
  return (
    <section className="relative min-h-[min(88svh,920px)] w-full overflow-hidden bg-ink">
      <CourseImagePlaceholder
        label={course.heroPlaceholderLabel}
        className="absolute inset-0 h-full w-full border-b border-studio/10"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/20"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 md:px-12 md:pb-24 lg:px-16">
        <div className="mx-auto w-full max-w-[100vw]">
          <p className="inline-flex w-fit items-center rounded-full border border-studio/40 bg-studio/95 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
            {course.subtitle}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2rem,7vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.02em] text-studio">
            {course.title}
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-studio/80 sm:text-base">
            {course.description}
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-studio/15 pt-6">
            <div>
              <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/50">
                Duration
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-studio">{course.duration}</dd>
            </div>
            <div>
              <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/50">
                Level
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-studio">{course.level}</dd>
            </div>
            <div>
              <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/50">
                Format
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-studio">{course.format}</dd>
            </div>
          </dl>
        </div>
      </div>

      <a
        href="#course-content"
        aria-label="Scroll to course content"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-studio/70 transition-opacity hover:text-studio"
      >
        <ChevronDown size={22} strokeWidth={1.75} aria-hidden />
      </a>
    </section>
  );
}
