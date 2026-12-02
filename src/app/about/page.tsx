import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutPrinciples } from "@/components/sections/AboutPrinciples";
import { AboutSkills } from "@/components/sections/AboutSkills";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { aboutPage } from "@/data/content";

export const metadata: Metadata = aboutPage.metadata;

export default function AboutPage() {
  return (
    <main>
      <PageHero {...aboutPage.hero} />
      <AboutIntro {...aboutPage.intro} />
      <AboutSkills {...aboutPage.skills} />
      <Process {...aboutPage.journey} />
      <AboutPrinciples {...aboutPage.principles} />
      <PageCta {...aboutPage.cta} />
    </main>
  );
}