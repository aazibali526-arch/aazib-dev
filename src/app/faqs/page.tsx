import type { Metadata } from "next";
import { FaqList } from "@/components/sections/FaqList";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { faqCategories, faqsPage } from "@/data/content";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = faqsPage.metadata;

export default function FaqsPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ])}
      />
      <PageHero {...faqsPage.hero} />
      <Section label="Frequently asked questions">
        <SectionIntro {...faqsPage.intro} />
        <FaqList categories={faqCategories} />
      </Section>
      <PageCta {...faqsPage.cta} />
    </main>
  );
}