import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { schedulePage } from "@/data/content";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = schedulePage.metadata;

export default function SchedulePage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Schedule Consultation", path: "/schedule" },
        ])}
      />
      <PageHero {...schedulePage.hero} />
      <ContactFormSection {...schedulePage.formSection} />
    </main>
  );
}