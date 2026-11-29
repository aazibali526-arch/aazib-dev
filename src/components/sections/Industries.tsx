import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Card } from "@/components/ui/Card";
import { industries, industriesSection } from "@/data/industries";

export function Industries() {
  return (
    <Section label="Industries">
      <SectionIntro {...industriesSection.intro} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <Card
            key={industry.title}
            icon={industry.icon}
            title={industry.title}
            description={industry.description}
            hoverIconOnCard
          />
        ))}
      </div>
    </Section>
  );
}
