import {
  MEDIA_CLOSE_UP_AVATAR,
  MEDIA_NICHE_IMAGE,
  MEDIA_PERSONA_DUMMY_VIDEO,
} from "@/data/media";

export interface AiPersonaGalleryImage {
  kind: "image";
  src: string;
  alt: string;
  /** CSS object-position, e.g. `center 35%`, `22% top`. */
  objectPosition?: string;
  /** Defaults to `contain`; use `cover` when cropping with objectPosition. */
  objectFit?: "contain" | "cover";
}

export interface AiPersonaGalleryVideo {
  kind: "video";
  src: string;
  poster?: string;
  alt: string;
}

export interface AiPersonaGallery {
  left: [AiPersonaGalleryImage, AiPersonaGalleryImage];
  center: AiPersonaGalleryVideo;
  right: [AiPersonaGalleryImage, AiPersonaGalleryImage];
}

export interface AiPersonaDetail {
  slug: string;
  displayName: string;
  handle: string;
  niche: string;
  bio: string;
  heroImageSrc: string;
  gallery: AiPersonaGallery;
}

export const KAI_MERCER_SLUG = "kai-mercer";

export const AI_PERSONAS: Record<string, AiPersonaDetail> = {
  [KAI_MERCER_SLUG]: {
    slug: KAI_MERCER_SLUG,
    displayName: "Kai Mercer",
    handle: "@kai.mercer",
    niche: "Fashion model",
    bio: "Kai Mercer is a next-gen fashion AI twin built for editorial campaigns, lookbooks, and paid social. Trained on pose-locked references and brand-safe styling, he delivers runway-ready frames without studio reshoots. Use him for seasonal drops, e-commerce hero slots, and narrative fashion films where consistency and speed matter.",
    heroImageSrc: MEDIA_CLOSE_UP_AVATAR,
    gallery: {
      left: [
        {
          kind: "image",
          src: MEDIA_NICHE_IMAGE,
          alt: "Kai Mercer — profile left",
        },
        {
          kind: "image",
          src: MEDIA_NICHE_IMAGE,
          alt: "Kai Mercer — front view",
        },
      ],
      center: {
        kind: "video",
        src: MEDIA_PERSONA_DUMMY_VIDEO,
        poster: MEDIA_CLOSE_UP_AVATAR,
        alt: "Kai Mercer — showreel",
      },
      right: [
        {
          kind: "image",
          src: MEDIA_NICHE_IMAGE,
          alt: "Kai Mercer — back view",
        },
        {
          kind: "image",
          src: MEDIA_NICHE_IMAGE,
          alt: "Kai Mercer — profile right",
        },
      ],
    },
  },
};

export function getAiPersonaBySlug(slug: string): AiPersonaDetail | undefined {
  return AI_PERSONAS[slug];
}

export function getAllAiPersonaSlugs(): string[] {
  return Object.keys(AI_PERSONAS);
}

export function getAiPersonaPath(slug: string): string {
  return `/${slug}`;
}
