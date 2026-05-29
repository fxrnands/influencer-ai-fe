import { CourseImagePlaceholder } from "@/components/master-course/course-image-placeholder";
import type { MasterCourseDetail } from "@/data/master-courses";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

interface MasterCourseContentProps {
  course: MasterCourseDetail;
}

export function MasterCourseContent({ course }: MasterCourseContentProps) {
  return (
    <div id="course-content" className={`bg-ink text-studio ${SECTION_INLINE_PADDING}`}>
      <div className={`${SECTION_CONTENT_SHELL} py-16 sm:py-20 md:py-24`}>
        <section aria-labelledby="course-outcomes-heading" className="max-w-3xl">
          <h2
            id="course-outcomes-heading"
            className="font-display text-2xl font-bold tracking-[-0.02em] text-studio sm:text-3xl"
          >
            What you&apos;ll learn
          </h2>
          <ul className="mt-6 space-y-3">
            {course.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex gap-3 font-sans text-sm leading-relaxed text-studio/85 sm:text-base"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-eucalyptus" aria-hidden />
                {outcome}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="course-modules-heading" className="mt-16 sm:mt-20">
          <h2
            id="course-modules-heading"
            className="font-display text-2xl font-bold tracking-[-0.02em] text-studio sm:text-3xl"
          >
            Curriculum
          </h2>
          <ol className="mt-8 divide-y divide-studio/10 border-y border-studio/10">
            {course.modules.map((module, index) => (
              <li key={module.title} className="py-6 sm:py-8">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-studio/45">
                  Module {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-studio sm:text-2xl">
                  {module.title}
                </h3>
                <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-studio/75 sm:text-base">
                  {module.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="course-gallery-heading" className="mt-16 sm:mt-20">
          <h2
            id="course-gallery-heading"
            className="font-display text-2xl font-bold tracking-[-0.02em] text-studio sm:text-3xl"
          >
            Inside the course
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {course.gallery.map((item) => (
              <div
                key={item.label}
                className={`overflow-hidden rounded-xl border border-studio/15 ${item.aspectClass}`}
              >
                <CourseImagePlaceholder label={item.label} className="h-full w-full" />
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 flex flex-wrap items-center gap-4 sm:mt-20">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-studio px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-90"
          >
            Enroll now
          </button>
          <p className="font-sans text-sm text-studio/55">Placeholder CTA — pricing coming soon.</p>
        </div>
      </div>
    </div>
  );
}
