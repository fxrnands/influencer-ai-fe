export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Platform",
    links: [
      { label: "Clone Studio", href: "#" },
      { label: "AI Niches", href: "#" },
      { label: "Master Courses", href: "#" },
      { label: "Campaign Workspace", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Prompt Library", href: "#" },
      { label: "Brand Guardrails", href: "#" },
      { label: "Creator Playbooks", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
];

export const FOOTER_MARQUEE_ITEMS: string[] = [
  "AI CONTENT STUDIO",
  "AI UGC ENGINE",
  "AI VIDEO ADS",
  "VOICE LOCK",
  "BRAND GUARDRAILS",
  "CREATOR CRM",
  "PERFORMANCE HOOKS",
  "PUBLISH FASTER",
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Cookies", href: "#" },
];
