import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyApproach } from "@/components/sections/CaseStudyApproach";
import { CaseStudyMore } from "@/components/sections/CaseStudyMore";
import { CaseStudyOverview } from "@/components/sections/CaseStudyOverview";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { caseStudyCopy } from "@/data/portfolio";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { caseStudyHero, caseStudySlugs, getCaseStudy } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project?.caseStudy) return {};

  return buildPageMetadata({
    title: {
      absolute:
        project.caseStudy.seoTitle ?? `${project.title} Case Study | Aazib Ali`,
    },
    description: project.caseStudy.summary,
    path: `/portfolio/${project.id}`,
  });
}

async function CaseStudy({
  params,
}: Pick<PageProps<"/portfolio/[slug]">, "params">) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.id}` },
        ])}
      />
      <PageHero {...caseStudyHero(project)} />
      <CaseStudyOverview project={project} />
      <CaseStudyApproach project={project} />
      <CaseStudyMore project={project} />
      <PageCta {...caseStudyCopy.cta} />
    </main>
  );
}

export default function CaseStudyPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  return (
    <Suspense fallback={<main className="min-h-dvh" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}