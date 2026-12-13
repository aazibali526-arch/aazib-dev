import type { Metadata } from "next";
import { CodeWindow } from "@/components/sections/CodeWindow";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { JsonLd } from "@/components/shared/JsonLd";
import { TechCarousel } from "@/components/sections/TechCarousel";
import { Testimonials } from "@/components/sections/Testimonials";
import { Work } from "@/components/sections/Work";
import { contactPage, homeHero, homeMetadata } from "@/data/content";
import { homeJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = homeMetadata;

export default function Home() {
  return (
    <main>
      <JsonLd data={homeJsonLd(homeMetadata.description ?? "")} />
      <Hero {...homeHero} visual={<CodeWindow />} />
      <Services />
      <TechCarousel />
      <Work />
      <Process />
      <Testimonials />
      <Industries />
      <ContactFormSection {...contactPage.formSection} />
    </main>
  );
}