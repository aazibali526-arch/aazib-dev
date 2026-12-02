import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { contactPage } from "@/data/content";

export const metadata: Metadata = contactPage.metadata;

export default function ContactPage() {
  return (
    <main>
      <PageHero {...contactPage.hero} />
      <ContactInfo {...contactPage.info} />
      <ContactFormSection {...contactPage.formSection} />
      <MapEmbed {...contactPage.map} />
      <Process {...contactPage.process} background="alt" />
      <PageCta {...contactPage.cta} />
    </main>
  );
}