import { ProjectCard } from "@/components/sections/ProjectCard";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { caseStudyCopy } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import { relatedProjects } from "@/lib/projects";

export function CaseStudyMore({ project }: { project: Project }) {
  const more = relatedProjects(project);
  if (more.length === 0) return null;

  const { more: copy, backLabel } = caseStudyCopy;

  return (
    <Section label={copy.title} background="alt">
      <SectionIntro eyebrow={copy.eyebrow} title={copy.title} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 lg:grid-cols-12">
        {more.map((item) => (
          <ProjectCard key={item.id} project={item} />
        ))}
      </div>
      <div className="mt-6 flex justify-center md:mt-8 lg:mt-10">
        <Button fullWidthOnMobile variant="outline" href="/portfolio">
          {backLabel}
        </Button>
      </div>
    </Section>
  );
}