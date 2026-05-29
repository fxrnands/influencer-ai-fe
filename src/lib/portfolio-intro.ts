/** Bridge portfolio loading → hero navbar intro animation. */
export function dispatchPortfolioIntroComplete() {
  if (typeof window === "undefined") return;
  (window as Window & { __introLoadingDone?: boolean }).__introLoadingDone = true;
  window.dispatchEvent(new CustomEvent("intro-loading-complete"));
}
