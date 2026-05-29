"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect } from "react";

import { SITE_NAV_LINKS } from "@/data/site-nav";
import { useIntroComplete } from "@/hooks/use-intro-complete";
import { EASE_OUT_EXPO } from "@/lib/motion-timing";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

/** Scroll distance (px) over which transparent bar morphs into the pill. */
const PILL_MORPH_SCROLL_PX = 64;
/** Soft black — not pure #000, not brand brown ink. */
const PILL_BLACK_RGB = "20, 20, 20";

const NAV_TEXT_CLASS = "text-studio/90 transition-colors hover:text-studio";

const PILL_SPRING = { stiffness: 420, damping: 34, mass: 0.72 } as const;

function NavLinks() {
  return (
    <nav
      aria-label="Primary"
      className="flex min-w-0 flex-1 items-center justify-end gap-4 overflow-x-auto pl-4 scrollbar-none sm:gap-5 lg:gap-7"
    >
      {SITE_NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={`shrink-0 font-sans text-[10px] font-medium uppercase tracking-[0.22em] sm:text-[11px] ${NAV_TEXT_CLASS}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function SiteHeaderBar({ lenis }: { lenis: ReturnType<typeof useLenis> }) {
  const scrollProgress = useMotionValue(0);
  const pillProgress = useSpring(scrollProgress, PILL_SPRING);

  const syncScroll = useCallback(
    (scrollY: number) => {
      const progress = Math.min(1, Math.max(0, scrollY / PILL_MORPH_SCROLL_PX));
      scrollProgress.set(progress);
    },
    [scrollProgress],
  );

  useEffect(() => {
    syncScroll(typeof window !== "undefined" ? window.scrollY : 0);

    if (lenis) {
      const onLenisScroll = ({ scroll }: { scroll: number }) => syncScroll(scroll);
      lenis.on("scroll", onLenisScroll);
      return () => lenis.off("scroll", onLenisScroll);
    }

    const onWindowScroll = () => syncScroll(window.scrollY);
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    return () => window.removeEventListener("scroll", onWindowScroll);
  }, [lenis, syncScroll]);

  const borderRadius = useTransform(pillProgress, [0, 1], [0, 9999]);
  /**
   * Background fades in/out before shape morph finishes (scroll up → clear by ~22%).
   */
  const backgroundAlpha = useTransform(
    scrollProgress,
    [0, 0.1, 0.22, 0.34, 1],
    [0, 0, 0, 0.92, 0.92],
  );
  const shadowOffsetY = useTransform(scrollProgress, [0, 0.22, 0.34, 1], [0, 0, 10, 10]);
  const shadowBlur = useTransform(scrollProgress, [0, 0.22, 0.34, 1], [0, 0, 36, 36]);
  const shadowAlpha = useTransform(scrollProgress, [0, 0.1, 0.22, 0.34, 1], [0, 0, 0, 0.2, 0.2]);
  const paddingInline = useTransform(pillProgress, [0, 1], [0, 28]);
  const paddingBlock = useTransform(pillProgress, [0, 1], [8, 14]);
  const maxWidth = useTransform(pillProgress, [0, 1], ["100%", "72rem"]);
  const backdropBlur = useTransform(scrollProgress, [0, 0.22, 0.34, 1], [0, 0, 14, 14]);
  const scale = useTransform(pillProgress, [0, 0.32, 1], [1, 0.994, 1]);
  const y = useTransform(pillProgress, [0, 1], [0, 2]);

  const backgroundColor = useMotionTemplate`rgba(${PILL_BLACK_RGB}, ${backgroundAlpha})`;
  const boxShadow = useMotionTemplate`0 ${shadowOffsetY}px ${shadowBlur}px rgba(${PILL_BLACK_RGB}, ${shadowAlpha})`;
  const blurFilter = useMotionTemplate`blur(${backdropBlur}px)`;

  const logoClass = "text-studio transition-opacity hover:opacity-80";

  return (
    <motion.div
      className="mx-auto flex w-full items-center justify-between gap-4 will-change-[transform]"
      style={{
        borderRadius,
        backgroundColor,
        boxShadow,
        paddingLeft: paddingInline,
        paddingRight: paddingInline,
        paddingTop: paddingBlock,
        paddingBottom: paddingBlock,
        maxWidth,
        scale,
        y,
        backdropFilter: blurFilter,
      }}
    >
      <Link
        href="/"
        className={`shrink-0 font-display text-xs font-bold tracking-tight uppercase sm:text-sm ${logoClass}`}
      >
        INFLUENCER.AI
      </Link>

      <NavLinks />
    </motion.div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isIntroDone = useIntroComplete();
  const lenis = useLenis();

  const shell = (
    <div className={`${SECTION_CONTENT_SHELL} ${SECTION_INLINE_PADDING}`}>
      <SiteHeaderBar lenis={lenis} />
    </div>
  );

  if (isHomePage) {
    return (
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] pt-4 sm:pt-5 md:pt-6">
        <motion.div
          className="pointer-events-auto"
          initial={{ y: "-120%", opacity: 0 }}
          animate={isIntroDone ? { y: 0, opacity: 1 } : { y: "-120%", opacity: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: EASE_OUT_EXPO }}
        >
          {shell}
        </motion.div>
      </header>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[100] pt-4 sm:pt-5 md:pt-6">{shell}</header>
  );
}
