import { MasterCourseContent } from "@/components/master-course/master-course-content";
import { MasterCourseHero } from "@/components/master-course/master-course-hero";
import type { MasterCourseDetail } from "@/data/master-courses";

interface MasterCourseDetailPageProps {
  course: MasterCourseDetail;
}

export function MasterCourseDetailPage({ course }: MasterCourseDetailPageProps) {
  return (
    <main className="bg-ink text-studio">
      <MasterCourseHero course={course} />
      <MasterCourseContent course={course} />
    </main>
  );
}
