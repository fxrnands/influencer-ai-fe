"use client";

import { ArrowUpRight } from "lucide-react";

import { RevealInView } from "@/components/ui/reveal-in-view";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_LINK_GROUPS,
  FOOTER_MARQUEE_ITEMS,
} from "@/data/site-footer";
import { SECTION_CONTENT_SHELL, SECTION_INLINE_PADDING } from "@/lib/section-padding";

function FooterMarquee() {
  const items = [...FOOTER_MARQUEE_ITEMS, ...FOOTER_MARQUEE_ITEMS];

  return (
    <div
      aria-hidden
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-linen bg-ivory py-4"
    >
      <div className="footer-marquee-track flex w-max items-center gap-10">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-10 font-display text-sm font-semibold uppercase tracking-[0.28em] text-mocha sm:text-base"
          >
            {item}
            <span className="size-1.5 rounded-full bg-eucalyptus" />
          </span>
        ))}
      </div>
    </div>
  );
}

function FooterLinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-mocha">
        {title}
      </p>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="group inline-flex items-center gap-1.5 font-sans text-sm text-ink/75 transition-colors hover:text-ink"
            >
              {link.label}
              <ArrowUpRight
                className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-linen text-ink">
      <div className={`relative ${SECTION_CONTENT_SHELL} ${SECTION_INLINE_PADDING}`}>
        <RevealInView margin="-60px" className="pt-20 pb-14 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow className="tracking-[0.35em] text-mocha">
                Start creating
              </SectionEyebrow>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-ink">
                One twin.
                <br />
                Infinite campaigns.
              </h2>
              <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-ink/75 md:text-lg">
                Launch your AI creator profile, lock your voice, and ship platform-native content without
                the reshoot roulette.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-stretch lg:pb-1">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-ink px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-studio transition-opacity hover:opacity-85"
              >
                Build your twin
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center border border-ink/20 bg-studio px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-ink/40"
              >
                Book a demo
              </a>
            </div>
          </div>
        </RevealInView>
      </div>

      <FooterMarquee />

      <div className={`relative ${SECTION_CONTENT_SHELL} ${SECTION_INLINE_PADDING}`}>
        <div className="grid gap-12 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-4 lg:gap-10 lg:py-20">
          <div className="lg:col-span-1">
            <div className="inline-flex items-center justify-between gap-6 bg-studio px-5 py-2.5">
              <span className="font-display text-sm font-bold uppercase tracking-tight text-ink">
                INFLUENCER.AI
              </span>
            </div>
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-ink/70">
              The AI content studio for creators and teams who treat influence like a product.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-linen bg-studio px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mocha">
              <span className="size-1.5 rounded-full bg-eucalyptus" aria-hidden />
              Systems online
            </div>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <FooterLinkColumn key={group.title} title={group.title} links={group.links} />
          ))}
        </div>

        <div className="border-t border-dashed border-mocha/35 py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-xs text-ink/55">
              © {year} Influencer.AI. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-5">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-xs uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p
            aria-hidden
            className="pointer-events-none mt-10 select-none font-display text-[clamp(3.5rem,14vw,11rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-ink/[0.06]"
          >
            Influence, reimagined.
          </p>
        </div>
      </div>
    </footer>
  );
}
