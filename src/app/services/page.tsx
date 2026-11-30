import type { Metadata } from "next";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { servicesPage } from "@/data/servicesPage";

export const metadata: Metadata = servicesPage.metadata;

export default function ServicesPage() {
  return (
    <main>
      <PageHero {...servicesPage.hero} />
      <ServicesOverview
        intro={servicesPage.intro}
        details={servicesPage.details}
      />
      <Process {...servicesPage.process} background="alt" />
      <PageCta {...servicesPage.cta} />
    </main>
  );
}