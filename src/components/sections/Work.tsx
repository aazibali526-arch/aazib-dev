import { ProjectCard } from "@/components/sections/ProjectCard";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { projects, workSection } from "@/data/projects";

export function Work() {
  const ordered = [...projects].sort((a, b) => a.priority - b.priority);

  return (
    <Section label="Work" background="alt">
      <SectionIntro {...workSection.intro} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 md:max-lg:[&>:last-child]:col-span-2 lg:grid-cols-12">
        {ordered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-6 flex flex-col items-center gap-4 text-center md:mt-8 lg:mt-10">
        <p className="font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg">
          {workSection.cta.text}
        </p>
        <Button variant="outline" href={workSection.cta.href}>
          {workSection.cta.label}
        </Button>
      </div>
    </Section>
  );
}