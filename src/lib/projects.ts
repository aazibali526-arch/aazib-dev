import { caseStudyCopy, portfolioPage } from "@/data/portfolio";
import type { HeroContent } from "@/data/hero";
import { projects } from "@/data/projects";
import type { Project, ProjectGroupId } from "@/data/projects";

const ordered: Project[] = [...projects].sort((a, b) => a.priority - b.priority);

export function homeProjects(): Project[] {
  return ordered.filter((project) => project.showOnHome);
}

export function projectsInGroup(group: ProjectGroupId): Project[] {
  return ordered.filter((project) => project.group === group);
}

export function caseStudySlugs(): string[] {
  return ordered.filter((project) => project.caseStudy).map((project) => project.id);
}

export function getCaseStudy(slug: string): Project | undefined {
  return ordered.find((project) => project.id === slug && project.caseStudy);
}

function groupLabel(id: ProjectGroupId): string {
  return portfolioPage.groups.find((group) => group.id === id)?.label ?? "";
}

/**
 * Lays a group out on the 12-column grid: featured projects go full width,
 * the rest share the row evenly (one full, two halves, three or more thirds).
 */
export function arrangeGroup(list: Project[]): Project[] {
  const featured = list.filter((project) => project.featured);
  const rest = list.filter((project) => !project.featured);

  const shared: Pick<Project, "size" | "span"> =
    rest.length === 1
      ? { size: "large", span: 12 }
      : rest.length === 2
        ? { size: "medium", span: 6 }
        : { size: "medium", span: 4 };

  return [
    ...featured.map((project) => ({ ...project, size: "large" as const, span: 12 as const })),
    ...rest.map((project) => ({ ...project, ...shared })),
  ];
}

/** Other projects, same group first, shown as equal half-width cards. */
export function relatedProjects(project: Project, limit = 2): Project[] {
  const others = ordered.filter((item) => item.id !== project.id);
  const sameGroup = others.filter((item) => item.group === project.group);
  const rest = others.filter((item) => item.group !== project.group);

  return [...sameGroup, ...rest].slice(0, limit).map((item) => ({
    ...item,
    size: "medium" as const,
    span: 6 as const,
    featured: false,
  }));
}

export function caseStudyHero(project: Project): HeroContent {
  const { eyebrow, sourceLabel, liveLabel, backLabel } = caseStudyCopy;

  const primaryCta = project.repo
    ? { label: sourceLabel, href: project.repo }
    : project.live
      ? { label: liveLabel, href: project.live }
      : undefined;

  const secondaryCta =
    project.repo && project.live
      ? { label: liveLabel, href: project.live }
      : { label: backLabel, href: "/portfolio" };

  return {
    eyebrow: `${eyebrow} · ${groupLabel(project.group)}`,
    title: project.title,
    lead: project.tagline,
    primaryCta,
    secondaryCta,
  };
}