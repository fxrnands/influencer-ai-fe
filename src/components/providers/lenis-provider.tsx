"use client";

import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { useIntroComplete } from "@/hooks/use-intro-complete";

const LENIS_OPTIONS: LenisOptions = {
  lerp: 0.08,
  duration: 1.1,
  smoothWheel: true,
  syncTouch: false,
  touchMultiplier: 1.15,
  wheelMultiplier: 1,
};

function LenisScrollPolicy() {
  const pathname = usePathname();
  const introDone = useIntroComplete();
  const lenis = useLenis();
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!lenis) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (reducedMotionQuery.matches) {
        lenis.stop();
        return;
      }
      if (isHomePage && !introDone) {
        lenis.stop();
        return;
      }
      lenis.start();
    };

    sync();
    reducedMotionQuery.addEventListener("change", sync);
    return () => reducedMotionQuery.removeEventListener("change", sync);
  }, [introDone, isHomePage, lenis]);

  return null;
}

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisScrollPolicy />
      {children}
    </ReactLenis>
  );
}
