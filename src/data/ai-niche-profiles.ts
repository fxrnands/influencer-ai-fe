export interface AiNicheProfile {
  id: string;
  displayName: string;
  role: string;
  focus: string;
  tone: string;
  bio: string;
  imageSrc: string;
  parallaxRotate: number;
}

export const NICHE_BEAUTY_IMAGE_SRC = "/images/beauty-niche.png";
export const NICHE_DOCTOR_IMAGE_SRC = "/images/doctor-niche.png";
export const NICHE_TECH_IMAGE_SRC = "/images/tech-niche.png";

export const AI_NICHE_PROFILES: AiNicheProfile[] = [
  {
    id: "NIC-01",
    displayName: "Maya Voss-Lin",
    role: "Beauty AI vlogger",
    focus: "Skincare routines, GRWM, shade-matched tutorials",
    tone: "Warm, confident, editorial",
    bio: "Generated for a skincare launch in SEA. Holds brand voice lock and compliance cues for claims.",
    imageSrc: NICHE_BEAUTY_IMAGE_SRC,
    parallaxRotate: -6,
  },
  {
    id: "NIC-02",
    displayName: "Jordan K.",
    role: "Doctor",
    focus: "Hook-first UGC, CTA variants, paid social safe zones",
    tone: "Direct, punchy, conversion-led",
    bio: "Built for a DTC apparel sprint. Optimized for Meta/TikTok aspect ratios and rapid A/B hooks.",
    imageSrc: NICHE_DOCTOR_IMAGE_SRC,
    parallaxRotate: 4,
  },
  {
    id: "NIC-03",
    displayName: "Sari Dewi",
    role: "Lifestyle UGC narrator",
    focus: "Testimonials, unboxing, day-in-the-life",
    tone: "Natural, peer-to-peer, low hype",
    bio: "Trained on brand testimonials and disclosure scripts. Outputs feel native, not templated.",
    imageSrc: NICHE_BEAUTY_IMAGE_SRC,
    parallaxRotate: -3,
  },
  {
    id: "NIC-04",
    displayName: "Alex Mercer",
    role: "Tech explain creator",
    focus: "Product walkthroughs, feature breakdowns, B-roll cues",
    tone: "Clear, calm, expert-adjacent",
    bio: "Generated for a SaaS onboarding series. Keeps jargon controlled and pacing tight for retention.",
    imageSrc: NICHE_TECH_IMAGE_SRC,
    parallaxRotate: 8,
  },
  {
    id: "NIC-05",
    displayName: "Rina Okada",
    role: "Fashion editorial twin",
    focus: "Lookbooks, styling notes, trend commentary",
    tone: "Poised, visual-first, minimal fluff",
    bio: "Used for seasonal drops and runway-adjacent socials. Mirrors house style guides and shot lists.",
    imageSrc: NICHE_TECH_IMAGE_SRC,
    parallaxRotate: -5,
  },
];
