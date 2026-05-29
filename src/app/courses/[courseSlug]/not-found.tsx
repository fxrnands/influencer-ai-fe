import Link from "next/link";

export default function MasterCourseNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center text-studio">
      <p className="font-display text-2xl font-bold uppercase tracking-wide">Course not found</p>
      <Link
        href="/#courses"
        className="font-sans text-sm uppercase tracking-[0.2em] text-studio/70 transition-opacity hover:opacity-100"
      >
        Back to courses
      </Link>
    </main>
  );
}
