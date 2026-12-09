import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { contactPage, servicesPage } from "@/data/content";

export const metadata: Metadata = servicesPage.metadata;

const marqueeItems = servicesPage.details.flatMap((detail) => detail.points);

export default function ServicesPage() {
  return (
    <main>
      <PageHero {...servicesPage.hero} />
      <ServicesOverview intro={servicesPage.intro} />
      <Process {...servicesPage.process} background="alt" />
      <ServicesMarquee items={marqueeItems} />
      <ContactFormSection {...contactPage.formSection} />
    </main>
  );
}