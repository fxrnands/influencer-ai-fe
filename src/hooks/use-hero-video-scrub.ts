"use client";

import { useLenis } from "lenis/react";
import { type RefObject, useEffect, useRef, useState } from "react";

import {
  getHeroScrubDistancePx,
  getHeroScrubProgress,
  syncHeroVideoToProgress,
} from "@/lib/hero-video-scrub";

interface UseHeroVideoScrubOptions {
  sectionRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  enabled: boolean;
}

export function useHeroVideoScrub({
  sectionRef,
  videoRef,
  enabled,
}: UseHeroVideoScrubOptions) {
  const lenis = useLenis();
  const [scrubDistancePx, setScrubDistancePx] = useState<number | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const scrubDistanceRef = useRef<number | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      if (video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      setVideoReady(true);
    };

    const onProgress = () => markReady();

    video.addEventListener("loadedmetadata", onProgress);
    video.addEventListener("canplaythrough", onProgress);

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      markReady();
    }

    return () => {
      video.removeEventListener("loadedmetadata", onProgress);
      video.removeEventListener("canplaythrough", onProgress);
    };
  }, [videoRef, enabled]);

  useEffect(() => {
    if (!enabled) {
      setVideoReady(false);
      setScrubDistancePx(null);
      scrubDistanceRef.current = null;
      return;
    }

    const video = videoRef.current;
    if (!video || !videoReady) return;

    const distance = getHeroScrubDistancePx(video.duration);
    scrubDistanceRef.current = distance;
    setScrubDistancePx(distance);
  }, [enabled, videoReady, videoRef]);

  useEffect(() => {
    if (!scrubDistancePx || !lenis) return;
    lenis.resize();
  }, [scrubDistancePx, lenis]);

  const scrubActive = enabled && videoReady && scrubDistancePx !== null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !scrubActive) return;

    video.autoplay = false;
    video.loop = false;
    video.pause();
    syncHeroVideoToProgress(video, 0);
  }, [scrubActive, videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!scrubActive || !video) return;

    let active = true;

    const tick = () => {
      if (!active) return;

      const section = sectionRef.current;
      const clip = videoRef.current;
      const distance = scrubDistanceRef.current;
      if (!section || !clip || distance === null) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const progress = getHeroScrubProgress(section, distance);
      syncHeroVideoToProgress(clip, progress);
      rafRef.current = requestAnimationFrame(tick);
    };

    const blockAutoplay = () => {
      const clip = videoRef.current;
      if (!clip || !active) return;
      clip.pause();
    };

    video.addEventListener("play", blockAutoplay);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("play", blockAutoplay);
    };
  }, [scrubActive, sectionRef, videoRef]);

  return { scrubDistancePx, scrubActive, videoReady };
}
