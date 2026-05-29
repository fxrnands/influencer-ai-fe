import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AiPersonaDetailPage } from "@/components/ai-persona/ai-persona-detail-page";
import { getAiPersonaBySlug, getAllAiPersonaSlugs } from "@/data/ai-personas";

interface AiPersonaPageProps {
  params: Promise<{ aiSlug: string }>;
}

export function generateStaticParams() {
  return getAllAiPersonaSlugs().map((aiSlug) => ({ aiSlug }));
}

export async function generateMetadata({ params }: AiPersonaPageProps): Promise<Metadata> {
  const { aiSlug } = await params;
  const persona = getAiPersonaBySlug(aiSlug);

  if (!persona) {
    return { title: "Persona not found — Influencer AI" };
  }

  return {
    title: `${persona.displayName} — Influencer AI`,
    description: persona.bio,
  };
}

export default async function AiPersonaPage({ params }: AiPersonaPageProps) {
  const { aiSlug } = await params;
  const persona = getAiPersonaBySlug(aiSlug);

  if (!persona) {
    notFound();
  }

  return <AiPersonaDetailPage persona={persona} />;
}
