import { Check } from "lucide-react";
import { ProjectPicture } from "@/components/sections/ProjectPicture";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { cardSurface, cardText, cardTitle } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import { caseStudyCopy } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function CaseStudyOverview({ project }: { project: Project }) {
  const { description, highlights, image, tech, category, details, repo, live } =
    project;
  const { overview, facts, sourceLabel, liveLabel } = caseStudyCopy;
  const rows = [{ label: facts.category, value: category }, ...details];

  return (
    <Section label={overview.title}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col lg:col-span-8">
          <SectionIntro
            eyebrow={overview.eyebrow}
            title={overview.title}
            lead={description}
            alignment="start"
          />

          {highlights.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    strokeWidth={2}
                    className="mt-1 size-4 shrink-0 text-blue-600"
                  />
                  <span className={cardText}>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {image ? (
            <div className="hero relative mt-6 aspect-video overflow-hidden rounded-card md:mt-8">
              <ProjectPicture
                image={image}
                sizes="(min-width: 1025px) 66vw, 100vw"
              />
            </div>
          ) : null}
        </div>

        <aside
          aria-label={facts.title}
          className={cn(cardSurface, "h-fit gap-4 lg:col-span-4")}
        >
          <h3 className={cardTitle}>{facts.title}</h3>

          <dl className="flex flex-col gap-3">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-col gap-1">
                <dt className={cn(cardText, "text-ink-900")}>{row.label}</dt>
                <dd className={cardText}>{row.value}</dd>
              </div>
            ))}
          </dl>

          {tech.length > 0 ? (
            <div className="flex flex-col gap-2">
              <h4 className={cn(cardText, "text-ink-900")}>{facts.techTitle}</h4>
              <ul className="flex flex-wrap gap-3">
                {tech.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {repo || live ? (
            <div className="flex flex-col gap-3">
              {repo ? (
                <Button
                  fullWidthOnMobile
                  variant="accent"
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {sourceLabel}
                </Button>
              ) : null}
              {live ? (
                <Button
                  fullWidthOnMobile
                  variant="outline"
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {liveLabel}
                </Button>
              ) : null}
            </div>
          ) : null}
        </aside>
      </div>
    </Section>
  );
}