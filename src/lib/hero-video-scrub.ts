/** Scroll pixels mapped to each second of hero video (scrub speed). */
export const HERO_SCRUB_PIXELS_PER_SECOND = 720;

/** Minimum scrub travel even for short clips. */
export const HERO_SCRUB_MIN_VIEWPORT_MULTIPLIER = 1.25;

/** Matches re-encoded hero clip (`fps=60`, `-g 1`). */
export const HERO_VIDEO_FPS = 60;

export function getHeroScrubDistancePx(videoDurationSeconds: number): number {
  const viewportHeight = typeof window === "undefined" ? 800 : window.innerHeight;
  const fromDuration = videoDurationSeconds * HERO_SCRUB_PIXELS_PER_SECOND;
  const minimum = viewportHeight * HERO_SCRUB_MIN_VIEWPORT_MULTIPLIER;
  return Math.round(Math.max(minimum, fromDuration));
}

export function isVideoSeekable(video: HTMLVideoElement): boolean {
  if (!Number.isFinite(video.duration) || video.duration <= 0) return false;
  if (video.seekable.length === 0) return false;
  return video.seekable.end(video.seekable.length - 1) >= video.duration - 0.25;
}

export function getHeroScrubProgress(
  section: HTMLElement,
  scrubDistancePx: number,
): number {
  if (scrubDistancePx <= 0) return 0;

  const traveled = Math.min(scrubDistancePx, Math.max(0, -section.getBoundingClientRect().top));
  return traveled / scrubDistancePx;
}

/** Applies the latest scroll target immediately (no wait for scroll end). */
export function syncHeroVideoToProgress(video: HTMLVideoElement, progress: number): void {
  if (!Number.isFinite(video.duration) || video.duration <= 0) return;
  if (!isVideoSeekable(video) && video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    return;
  }

  const clampedProgress = Math.min(1, Math.max(0, progress));
  const maxFrame = Math.max(0, Math.floor(video.duration * HERO_VIDEO_FPS) - 1);
  const frameIndex = Math.min(maxFrame, Math.round(clampedProgress * maxFrame));
  const targetTime = frameIndex / HERO_VIDEO_FPS;

  if (!video.paused) {
    video.pause();
  }

  const frameEpsilon = 1 / (HERO_VIDEO_FPS * 1.5);
  if (Math.abs(video.currentTime - targetTime) <= frameEpsilon) {
    return;
  }

  // fastSeek for realtime scrub; currentTime ensures the frame paints on WebKit.
  if (typeof video.fastSeek === "function") {
    try {
      video.fastSeek(targetTime);
    } catch {
      video.currentTime = targetTime;
      return;
    }
  }

  if (Math.abs(video.currentTime - targetTime) > frameEpsilon) {
    video.currentTime = targetTime;
  }
}
