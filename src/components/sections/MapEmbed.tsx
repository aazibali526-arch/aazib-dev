import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import type { MapContent } from "@/data/content";

export function MapEmbed({ intro, src, title }: MapContent) {
  return (
    <Section label="Location">
      <SectionIntro {...intro} />
      <div className="overflow-hidden rounded-card border border-border shadow-card">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-140 w-full border-0 grayscale"
        />
      </div>
    </Section>
  );
}