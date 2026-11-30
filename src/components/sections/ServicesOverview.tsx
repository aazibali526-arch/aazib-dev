import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { cardSurface } from "@/components/ui/cardStyles";
import { IconNode } from "@/components/ui/IconNode";
import { services } from "@/data/services";
import type { ServiceDetail } from "@/data/servicesPage";
import type { IntroContent } from "@/data/types";
import { cn } from "@/lib/utils";

interface ServicesOverviewProps {
  intro: IntroContent;
  details: ServiceDetail[];
}

export function ServicesOverview({ intro, details }: ServicesOverviewProps) {
  return (
    <Section label="Services">
      <SectionIntro {...intro} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const points =
            details.find((detail) => detail.slug === service.slug)?.points ??
            [];

          return (
            <Reveal key={service.slug} delay={index * 80} className="h-full">
              <article className={cn(cardSurface, "group h-full")}>
                <IconNode
                  icon={service.icon}
                  variant="strength"
                  hoverOnParent
                />

                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
                    {service.title}
                  </h3>
                  <p className="font-tag text-base font-normal leading-[1.6] text-ink-900">
                    {service.tagline}
                  </p>
                </div>

                <p className="font-body text-[13px] leading-[1.6] text-slate-600 md:text-sm lg:text-base">
                  {service.description}
                </p>

                <ul className="flex flex-1 flex-col gap-2 border-t border-border-strong pt-3">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="font-body text-[13px] leading-[1.6] text-ink-900 md:text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col">
                  <hr className="m-0 border-0 border-t border-border-strong" />
                  <div className="flex justify-end">
                    <Button variant="link" href={service.href}>
                      {service.linkLabel}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}