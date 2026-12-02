import type { Metadata } from "next";
import { FaqList } from "@/components/sections/FaqList";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { faqCategories, faqsPage } from "@/data/content";

export const metadata: Metadata = faqsPage.metadata;

export default function FaqsPage() {
  return (
    <main>
      <PageHero {...faqsPage.hero} />
      <Section label="Frequently asked questions">
        <SectionIntro {...faqsPage.intro} />
        <FaqList categories={faqCategories} />
      </Section>
      <PageCta {...faqsPage.cta} />
    </main>
  );
}