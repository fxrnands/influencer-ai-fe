"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Horizontal list with prev/next stepping by first child width + gap.
 * Gates disabled state until after mount to avoid hydration mismatches on `disabled`.
 */
export function useHorizontalCarousel() {
  const listRef = useRef<HTMLUListElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollControlsReady, setScrollControlsReady] = useState(false);

  const updateScrollState = useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    const maxLeft = list.scrollWidth - list.clientWidth;
    setCanScrollPrev(list.scrollLeft > 4);
    setCanScrollNext(list.scrollLeft < maxLeft - 4);
  }, []);

  const scrollByItem = useCallback((direction: "prev" | "next") => {
    const list = listRef.current;
    if (!list) return;

    const firstItem = list.querySelector("li");
    if (!firstItem) return;

    const itemWidth = firstItem.getBoundingClientRect().width;
    const styles = window.getComputedStyle(list);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = itemWidth + gap;

    list.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    updateScrollState();
    list.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    setScrollControlsReady(true);

    return () => {
      list.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const isPrevDisabled = scrollControlsReady ? !canScrollPrev : true;
  const isNextDisabled = scrollControlsReady ? !canScrollNext : false;

  return {
    listRef,
    scrollByItem,
    isPrevDisabled,
    isNextDisabled,
  } as const;
}
