import { ChevronLeft, ChevronRight } from "lucide-react";

const baseButtonClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-studio/35 bg-ink text-studio transition-colors enabled:hover:border-eucalyptus enabled:hover:text-eucalyptus disabled:cursor-not-allowed disabled:opacity-35";

interface CarouselNavButtonsProps {
  onPrev: () => void;
  onNext: () => void;
  prevDisabled: boolean;
  nextDisabled: boolean;
  prevLabel?: string;
  nextLabel?: string;
}

export function CarouselNavButtons({
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  prevLabel = "Previous",
  nextLabel = "Next",
}: CarouselNavButtonsProps) {
  return (
    <div className="flex items-center justify-end gap-3 md:pb-1">
      <button
        type="button"
        aria-label={prevLabel}
        onClick={onPrev}
        disabled={prevDisabled}
        className={baseButtonClass}
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        aria-label={nextLabel}
        onClick={onNext}
        disabled={nextDisabled}
        className={baseButtonClass}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
