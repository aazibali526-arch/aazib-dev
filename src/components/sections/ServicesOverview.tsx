import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Card } from "@/components/ui/Card";
import { services, type IntroContent } from "@/data/content";

export function ServicesOverview({ intro }: { intro: IntroContent }) {
  return (
    <Section label="Services">
      <SectionIntro {...intro} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 md:max-lg:[&>:last-child]:col-span-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card
            key={service.slug}
            icon={service.icon}
            title={service.title}
            tagline={service.tagline}
            description={service.description}
            image={service.image}
            link={{ href: service.href, label: service.linkLabel }}
            hoverIconOnCard
          />
        ))}
      </div>
    </Section>
  );
}