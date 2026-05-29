import type { AiPersonaGallery, AiPersonaGalleryImage } from "@/data/ai-personas";

interface AiPersonaGalleryProps {
  gallery: AiPersonaGallery;
}

/** Shorter than source portrait — tune per persona via `objectPosition` / `objectFit` in data. */
const GALLERY_PANEL_ASPECT = "aspect-[4/5]";
const SIDE_PANEL_CLASS = `relative min-w-0 flex-1 ${GALLERY_PANEL_ASPECT}`;
const CENTER_PANEL_CLASS = `relative min-w-0 flex-[1.32] ${GALLERY_PANEL_ASPECT} sm:flex-[1.38] md:flex-[1.42]`;

function GalleryImagePanel({ item }: { item: AiPersonaGalleryImage }) {
  const objectFit = item.objectFit ?? "contain";

  return (
    <div className={SIDE_PANEL_CLASS}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.alt}
        draggable={false}
        className="absolute inset-0 h-full w-full bg-[#dddddd] object-center"
        style={{
          objectFit,
          objectPosition: item.objectPosition ?? "center center",
        }}
      />
    </div>
  );
}

export function AiPersonaGallery({ gallery }: AiPersonaGalleryProps) {
  const { left, center, right } = gallery;

  return (
    <section id="persona-gallery" aria-label="Persona gallery" className="w-full bg-[#e0e0e0]">
      <div className="flex w-full">
        {left.map((item) => (
          <GalleryImagePanel key={item.alt} item={item} />
        ))}

        <div className={CENTER_PANEL_CLASS}>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={center.poster}
            aria-label={center.alt}
            className="absolute inset-0 h-full w-full bg-[#dddddd] object-cover object-center"
          >
            <source src={center.src} type="video/mp4" />
          </video>
        </div>

        {right.map((item) => (
          <GalleryImagePanel key={item.alt} item={item} />
        ))}
      </div>
    </section>
  );
}
