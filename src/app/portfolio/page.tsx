import type { Metadata } from "next";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGroups } from "@/components/sections/PortfolioGroups";
import { JsonLd } from "@/components/shared/JsonLd";
import { portfolioPage } from "@/data/portfolio";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = portfolioPage.metadata;

export default function PortfolioPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <PageHero {...portfolioPage.hero} />
      <PortfolioGroups />
      <PageCta {...portfolioPage.cta} />
    </main>
  );
}