import { Check } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { cardSurface, cardText, cardTitle } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import { caseStudyCopy } from "@/data/portfolio";
import type { Project } from "@/data/projects";

function ResultList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <article className={cardSurface}>
      <h3 className={cardTitle}>{title}</h3>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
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
    </article>
  );
}

export function CaseStudyApproach({ project }: { project: Project }) {
  const { caseStudy } = project;
  if (!caseStudy) return null;

  const { approach, outcomes, limitations } = caseStudy;
  const { approach: copy, results } = caseStudyCopy;
  const hasResults = outcomes.length > 0 || limitations.length > 0;
  const hasBothResults = outcomes.length > 0 && limitations.length > 0;
  const approachGrid =
    approach.length === 4
      ? "grid gap-4 md:grid-cols-2"
      : "grid gap-4 md:grid-cols-2 md:max-lg:[&>:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-3";

  return (
    <>
      {approach.length > 0 ? (
        <Section label={copy.title} background="alt">
          <SectionIntro eyebrow={copy.eyebrow} title={copy.title} alignment="start" />
          <div className={approachGrid}>
            {approach.map((step, index) => (
              <article key={step.title} className={cardSurface}>
                <Chip tone="soft" className="self-start">
                  {String(index + 1).padStart(2, "0")}
                </Chip>
                <h3 className={cardTitle}>{step.title}</h3>
                <p className={cardText}>{step.text}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}

      {hasResults ? (
        <Section label={results.title}>
          <SectionIntro
            eyebrow={results.eyebrow}
            title={results.title}
            alignment="start"
          />
          <div className={hasBothResults ? "grid gap-4 md:grid-cols-2" : "grid gap-4"}>
            <ResultList title={results.outcomes} items={outcomes} />
            <ResultList title={results.limitations} items={limitations} />
          </div>
        </Section>
      ) : null}
    </>
  );
}