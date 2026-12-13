import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { JsonLd } from "@/components/shared/JsonLd";
import { contactPage, servicesPage } from "@/data/content";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = servicesPage.metadata;

export default function ServicesPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero {...servicesPage.hero} />
      <ServicesOverview intro={servicesPage.intro} />
      <Process {...servicesPage.process} background="alt" />
      <ServicesMarquee details={servicesPage.details} />
      <ContactFormSection {...contactPage.formSection} />
    </main>
  );
}