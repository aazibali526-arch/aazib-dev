import { ProjectCard } from "@/components/sections/ProjectCard";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { portfolioPage } from "@/data/portfolio";
import { arrangeGroup, projectsInGroup } from "@/lib/projects";

export function PortfolioGroups() {
  return (
    <>
      {portfolioPage.groups.map((group, index) => {
        const list = projectsInGroup(group.id);
        if (list.length === 0) return null;

        return (
          <Section
            key={group.id}
            id={group.id}
            label={group.intro.title}
            background={index % 2 === 0 ? "alt" : "base"}
          >
            <SectionIntro {...group.intro} alignment="start" />
            <div className="grid gap-4 md:max-lg:grid-cols-2 md:max-lg:[&>:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-12">
              {arrangeGroup(list).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}