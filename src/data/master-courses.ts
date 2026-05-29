export interface MasterCourseModule {
  title: string;
  description: string;
}

export interface MasterCourseGalleryPlaceholder {
  label: string;
  /** Tailwind aspect ratio class, e.g. `aspect-video`. */
  aspectClass: string;
}

export interface MasterCourseDetail {
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  description: string;
  duration: string;
  level: string;
  format: string;
  outcomes: string[];
  modules: MasterCourseModule[];
  heroPlaceholderLabel: string;
  gallery: MasterCourseGalleryPlaceholder[];
}

export const MASTER_COURSES: MasterCourseDetail[] = [
  {
    slug: "claude-prompt-master-course",
    title: "Claude Prompt Master Course",
    subtitle: "Prompt Systems",
    blurb: "Design robust role chains, memory-safe prompt stacks, and production-ready Claude workflows.",
    description:
      "A hands-on program for building Claude prompt systems that survive real production traffic. You will learn role architecture, guardrails, evaluation loops, and deployment patterns used by high-output creator teams.",
    duration: "6 weeks",
    level: "Intermediate",
    format: "Self-paced + live labs",
    outcomes: [
      "Build multi-step Claude workflows with stable outputs",
      "Design memory-safe prompt stacks for long sessions",
      "Ship evaluation harnesses before going live",
    ],
    modules: [
      {
        title: "Prompt architecture fundamentals",
        description: "Role chains, context windows, and failure modes in production Claude apps.",
      },
      {
        title: "Memory & state design",
        description: "Session memory, summarization triggers, and safe context handoffs.",
      },
      {
        title: "Evaluation & iteration",
        description: "Test suites, regression checks, and prompt versioning workflows.",
      },
      {
        title: "Deployment playbook",
        description: "Latency budgets, fallbacks, and monitoring for live prompt systems.",
      },
    ],
    heroPlaceholderLabel: "Course hero — Claude workflows",
    gallery: [
      { label: "Module preview 01", aspectClass: "aspect-[4/3]" },
      { label: "Module preview 02", aspectClass: "aspect-[3/4]" },
      { label: "Module preview 03", aspectClass: "aspect-video" },
    ],
  },
  {
    slug: "gpt-image-tutorial",
    title: "GPT Image Tutorial",
    subtitle: "Visual Direction",
    blurb: "Craft image prompts with art direction logic, style control, and campaign-ready output quality.",
    description:
      "Learn to direct AI image generation like a creative lead. From mood boards to locked style guides, this course covers prompt structure, reference control, and batch workflows for campaign assets.",
    duration: "4 weeks",
    level: "Beginner–Intermediate",
    format: "Video lessons + templates",
    outcomes: [
      "Write art-direction-first image prompts",
      "Maintain visual consistency across a campaign set",
      "Export assets ready for paid social and e-commerce",
    ],
    modules: [
      {
        title: "Visual language & references",
        description: "Mood, lighting, lens language, and reference stacking for GPT image models.",
      },
      {
        title: "Style locking",
        description: "Palette control, character continuity, and negative prompt strategy.",
      },
      {
        title: "Campaign batches",
        description: "Grid planning, aspect ratios, and safe-zone composition for ads.",
      },
    ],
    heroPlaceholderLabel: "Course hero — Visual direction",
    gallery: [
      { label: "Lookbook frame A", aspectClass: "aspect-[3/4]" },
      { label: "Lookbook frame B", aspectClass: "aspect-[3/4]" },
      { label: "Campaign still", aspectClass: "aspect-[4/3]" },
    ],
  },
  {
    slug: "ai-video-ads-sprint",
    title: "AI Video Ads Sprint",
    subtitle: "Performance Ads",
    blurb: "Turn hooks into high-converting scripts, storyboard faster, and launch short-form ads at scale.",
    description:
      "A sprint-format course for performance marketers and creators shipping short-form video ads. Script hooks, storyboard templates, and AI-assisted edit pipelines from concept to publish-ready cuts.",
    duration: "2 weeks",
    level: "Intermediate",
    format: "Sprint cohort",
    outcomes: [
      "Write hook-first scripts optimized for retention",
      "Storyboard 15–30s ads in under an hour",
      "Run a repeatable AI video production pipeline",
    ],
    modules: [
      {
        title: "Hook engineering",
        description: "Pattern interrupts, proof stacks, and CTA timing for paid social.",
      },
      {
        title: "Storyboard at speed",
        description: "Shot lists, B-roll cues, and caption-safe framing.",
      },
      {
        title: "Production pipeline",
        description: "AI video tools, voiceover sync, and export specs by platform.",
      },
    ],
    heroPlaceholderLabel: "Course hero — Video ads",
    gallery: [
      { label: "Storyboard panel", aspectClass: "aspect-video" },
      { label: "Ad frame 01", aspectClass: "aspect-[9/16]" },
      { label: "Ad frame 02", aspectClass: "aspect-[9/16]" },
    ],
  },
  {
    slug: "ugc-script-engine",
    title: "UGC Script Engine",
    subtitle: "Creator Native",
    blurb: "Build repeatable UGC scripts for testimonial, unboxing, and social-first creator formats.",
    description:
      "Systematize UGC scripting so every creator brief sounds native, not templated. Covers testimonial arcs, unboxing beats, disclosure-safe copy, and modular scripts your team can reuse.",
    duration: "3 weeks",
    level: "All levels",
    format: "Templates + workshops",
    outcomes: [
      "Produce disclosure-safe UGC scripts at scale",
      "Modularize scripts for multiple creators and niches",
      "Increase approval rates on first submission",
    ],
    modules: [
      {
        title: "UGC voice & structure",
        description: "Peer tone, pacing, and authenticity markers that pass platform review.",
      },
      {
        title: "Format playbooks",
        description: "Testimonial, unboxing, GRWM, and problem-solution templates.",
      },
      {
        title: "Brief-to-script workflow",
        description: "Client inputs, revision loops, and creator handoff checklists.",
      },
    ],
    heroPlaceholderLabel: "Course hero — UGC scripts",
    gallery: [
      { label: "Script template", aspectClass: "aspect-[4/3]" },
      { label: "Creator frame", aspectClass: "aspect-[3/4]" },
      { label: "Brief sample", aspectClass: "aspect-[4/3]" },
    ],
  },
  {
    slug: "prompt-monetization-playbook",
    title: "Prompt Monetization Playbook",
    subtitle: "Digital Product",
    blurb: "Package your prompt expertise into sellable products and scalable educational offers.",
    description:
      "Turn prompt skills into revenue: productized prompt packs, mini-courses, and licensing offers. Pricing, packaging, delivery, and launch sequences for solo creators and small agencies.",
    duration: "5 weeks",
    level: "Intermediate–Advanced",
    format: "Playbook + office hours",
    outcomes: [
      "Package prompts into sellable digital products",
      "Price and position offers for creator and B2B buyers",
      "Launch with a repeatable funnel and delivery stack",
    ],
    modules: [
      {
        title: "Product packaging",
        description: "SKU design, deliverable formats, and perceived value framing.",
      },
      {
        title: "Pricing & positioning",
        description: "Tiers, bundles, and licensing models for prompt IP.",
      },
      {
        title: "Launch & delivery",
        description: "Sales pages, onboarding, and support without burnout.",
      },
    ],
    heroPlaceholderLabel: "Course hero — Monetization",
    gallery: [
      { label: "Product mockup", aspectClass: "aspect-[4/3]" },
      { label: "Sales page", aspectClass: "aspect-video" },
      { label: "Delivery flow", aspectClass: "aspect-[4/3]" },
    ],
  },
];

export function getMasterCourseBySlug(slug: string): MasterCourseDetail | undefined {
  return MASTER_COURSES.find((course) => course.slug === slug);
}

export function getAllMasterCourseSlugs(): string[] {
  return MASTER_COURSES.map((course) => course.slug);
}

export function getMasterCoursePath(slug: string): string {
  return `/courses/${slug}`;
}
