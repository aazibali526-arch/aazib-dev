import type { Metadata } from "next";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGroups } from "@/components/sections/PortfolioGroups";
import { portfolioPage } from "@/data/portfolio";

export const metadata: Metadata = portfolioPage.metadata;

export default function PortfolioPage() {
  return (
    <main>
      <PageHero {...portfolioPage.hero} />
      <PortfolioGroups />
      <PageCta {...portfolioPage.cta} />
    </main>
  );
}