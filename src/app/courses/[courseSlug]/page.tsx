import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MasterCourseDetailPage } from "@/components/master-course/master-course-detail-page";
import { getAllMasterCourseSlugs, getMasterCourseBySlug } from "@/data/master-courses";

interface MasterCoursePageProps {
  params: Promise<{ courseSlug: string }>;
}

export function generateStaticParams() {
  return getAllMasterCourseSlugs().map((courseSlug) => ({ courseSlug }));
}

export async function generateMetadata({ params }: MasterCoursePageProps): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getMasterCourseBySlug(courseSlug);

  if (!course) {
    return { title: "Course not found — Influencer AI" };
  }

  return {
    title: `${course.title} — Influencer AI`,
    description: course.blurb,
  };
}

export default async function MasterCoursePage({ params }: MasterCoursePageProps) {
  const { courseSlug } = await params;
  const course = getMasterCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return <MasterCourseDetailPage course={course} />;
}
