import { ProjectCard } from "@/components/sections/ProjectCard";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { workSection } from "@/data/projects";
import { homeProjects } from "@/lib/projects";

export function Work() {
  return (
    <Section label="Work" background="alt">
      <SectionIntro {...workSection.intro} />
      <div className="grid gap-4 md:max-lg:grid-cols-2 md:max-lg:[&>:last-child]:col-span-2 lg:grid-cols-12">
        {homeProjects().map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-6 flex flex-col items-center gap-4 text-center md:mt-8 lg:mt-10">
        <p className="font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg">
          {workSection.cta.text}
        </p>
        <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
          <Button fullWidthOnMobile variant="accent" href={workSection.allCta.href}>
            {workSection.allCta.label}
          </Button>
          <Button fullWidthOnMobile variant="outline" href={workSection.cta.href}>
            {workSection.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}