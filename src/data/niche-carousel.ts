import { AI_PERSONAS, KAI_MERCER_SLUG } from "@/data/ai-personas";
import { MEDIA_NICHE_IMAGE } from "@/data/media";

export interface NicheCarouselSlide {
  slug: string;
  src: string;
  displayName: string;
  niche: string;
  bio: string;
}

const kaiMercer = AI_PERSONAS[KAI_MERCER_SLUG];

const kaiMercerSlide: NicheCarouselSlide = {
  slug: kaiMercer.slug,
  src: MEDIA_NICHE_IMAGE,
  displayName: kaiMercer.displayName,
  niche: kaiMercer.niche,
  bio: kaiMercer.bio,
};

/** Shared model twin for all carousel slides (for now). */
export const NICHE_CAROUSEL_SLIDES: NicheCarouselSlide[] = [
  kaiMercerSlide,
  kaiMercerSlide,
  kaiMercerSlide,
  kaiMercerSlide,
];

export const NICHE_CAROUSEL_TRANSITION_MS = 650;
export const NICHE_CAROUSEL_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
