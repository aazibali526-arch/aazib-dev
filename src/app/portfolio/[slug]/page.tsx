import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyApproach } from "@/components/sections/CaseStudyApproach";
import { CaseStudyMore } from "@/components/sections/CaseStudyMore";
import { CaseStudyOverview } from "@/components/sections/CaseStudyOverview";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { caseStudyCopy } from "@/data/portfolio";
import { caseStudyHero, caseStudySlugs, getCaseStudy } from "@/lib/projects";

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project?.caseStudy) return {};

  return {
    title: `${project.title} Case Study`,
    description: project.caseStudy.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  return (
    <main>
      <PageHero {...caseStudyHero(project)} />
      <CaseStudyOverview project={project} />
      <CaseStudyApproach project={project} />
      <CaseStudyMore project={project} />
      <PageCta {...caseStudyCopy.cta} />
    </main>
  );
}