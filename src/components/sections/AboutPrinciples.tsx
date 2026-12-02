import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { AboutPage } from "@/data/content";

export function AboutPrinciples({
  label,
  intro,
  items,
  cta,
}: AboutPage["principles"]) {
  return (
    <Section label={label} background="alt">
      <SectionIntro {...intro} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={index * 80} className="h-full">
            <Card
              icon={item.icon}
              title={item.title}
              description={item.description}
              className="h-full"
              hoverIconOnCard
            />
          </Reveal>
        ))}
      </div>
      <div className="mt-6 flex justify-center md:mt-8 lg:mt-10">
        <Button fullWidthOnMobile variant="accent" href={cta.href}>
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}