import { ImageIcon } from "lucide-react";

interface CourseImagePlaceholderProps {
  label: string;
  className?: string;
}

export function CourseImagePlaceholder({ label, className = "" }: CourseImagePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-studio/10 text-studio/45 ${className}`}
      role="img"
      aria-label={label}
    >
      <ImageIcon className="size-8 sm:size-9" aria-hidden />
      <span className="max-w-[18ch] px-4 text-center font-sans text-[10px] font-semibold uppercase tracking-[0.24em] sm:text-[11px]">
        {label}
      </span>
    </div>
  );
}
