import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { PageHero } from "@/components/sections/PageHero";
import { schedulePage } from "@/data/schedule";

export const metadata: Metadata = schedulePage.metadata;

export default function SchedulePage() {
  return (
    <main>
      <PageHero {...schedulePage.hero} />
      <ContactFormSection {...schedulePage.formSection} />
    </main>
  );
}