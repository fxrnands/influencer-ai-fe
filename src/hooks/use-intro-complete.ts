"use client";

import { useEffect, useState } from "react";

function readIntroDoneFromWindow(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean((window as Window & { __introLoadingDone?: boolean }).__introLoadingDone);
}

/**
 * True only after the intro overlay is fully removed (`phase === "done"`).
 */
export function useIntroComplete() {
  const [isIntroDone, setIsIntroDone] = useState(readIntroDoneFromWindow);

  useEffect(() => {
    if (isIntroDone) return;

    const onComplete = () => setIsIntroDone(true);
    window.addEventListener("intro-loading-complete", onComplete);
    return () => window.removeEventListener("intro-loading-complete", onComplete);
  }, [isIntroDone]);

  return isIntroDone;
}
