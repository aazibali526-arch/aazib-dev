import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { cardSurface } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import type { AboutPage } from "@/data/about";
import { techSection } from "@/data/tech";
import { cn } from "@/lib/utils";

export function AboutSkills({ intro }: AboutPage["skills"]) {
  return (
    <Section id="expertise" label="Skills" background="alt">
      <SectionIntro {...intro} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {techSection.categories.map((category, index) => (
          <Reveal
            key={category.name}
            delay={(index % 3) * 80}
            className="h-full"
          >
            <article className={cn(cardSurface, "h-full")}>
              <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
                {category.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <Chip>{item.name}</Chip>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}