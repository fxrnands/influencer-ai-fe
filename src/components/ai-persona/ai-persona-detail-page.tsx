import { AiPersonaGallery } from "@/components/ai-persona/ai-persona-gallery";
import { AiPersonaHero } from "@/components/ai-persona/ai-persona-hero";
import type { AiPersonaDetail } from "@/data/ai-personas";

interface AiPersonaDetailPageProps {
  persona: AiPersonaDetail;
}

export function AiPersonaDetailPage({ persona }: AiPersonaDetailPageProps) {
  return (
    <main className="bg-black text-white">
      <AiPersonaHero persona={persona} />
      <AiPersonaGallery gallery={persona.gallery} />
    </main>
  );
}
