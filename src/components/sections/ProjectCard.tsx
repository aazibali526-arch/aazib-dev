import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { ProjectPicture } from "@/components/sections/ProjectPicture";
import { cardSurface } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import type { Project, ProjectSize, ProjectSpan } from "@/data/projects";
import { cn } from "@/lib/utils";

const spans: Record<ProjectSpan, string> = {
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};

const chipLimits: Record<ProjectSize, number> = {
  large: 12,
  medium: 5,
  small: 3,
};

const visualSizes: Record<ProjectSize, string> = {
  large: "md:min-h-72 md:w-5/12 md:shrink-0 lg:min-h-80",
  medium: "md:max-lg:aspect-auto md:max-lg:min-h-48 md:max-lg:flex-1",
  small:
    "md:max-lg:aspect-auto md:max-lg:min-h-48 md:max-lg:flex-1 lg:aspect-auto lg:w-2/5 lg:shrink-0",
};

const headingText =
  "font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl";

const bodyText =
  "font-body text-[13px] leading-[1.6] text-slate-600 md:text-sm lg:text-base";

function layoutClasses({ size, visualPosition }: Project): string {
  const reverse = visualPosition === "right";

  if (size === "large") {
    return cn(
      "md:max-lg:col-span-2 md:gap-4",
      reverse ? "md:flex-row-reverse" : "md:flex-row",
    );
  }

  if (size === "small") {
    return cn("lg:gap-4", reverse ? "lg:flex-row-reverse" : "lg:flex-row");
  }

  return "";
}

function ProjectVisual({
  size,
  image,
  icon: Icon,
}: Pick<Project, "size" | "image" | "icon">) {
  return (
    <div
      className={cn(
        "hero relative flex aspect-video items-center justify-center overflow-hidden rounded-card",
        visualSizes[size],
      )}
    >
      {image ? (
        <ProjectPicture image={image} />
      ) : Icon ? (
        <Icon aria-hidden="true" strokeWidth={2} className="size-10 text-surface-50" />
      ) : null}
    </div>
  );
}

function ProjectTitle({ title, link }: Pick<Project, "title" | "link">) {
  if (!link) return <h3 className={headingText}>{title}</h3>;

  const linkClasses =
    "group inline-flex items-start gap-2 transition-colors duration-300 ease-smooth hover:text-blue-600";
  const content = (
    <>
      {title}
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={2}
        className="mt-1 size-5 shrink-0 transition-transform duration-300 ease-smooth group-hover:-translate-y-1 group-hover:translate-x-1"
      />
    </>
  );

  return (
    <h3 className={headingText}>
      {/^https?:\/\//.test(link) ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className={linkClasses}>
          {content}
        </a>
      ) : (
        <Link href={link} className={linkClasses}>
          {content}
        </Link>
      )}
    </h3>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const {
    title,
    tagline,
    description,
    category,
    size,
    span,
    featured,
    badge,
    highlights,
    note,
    details,
    tags,
    tech,
    link,
    image,
    icon,
  } = project;

  const isLarge = size === "large";
  const chipSource = size === "small" && tech.length === 0 ? tags : tech;
  const chips = chipSource.slice(0, chipLimits[size]);
  const hiddenCount = chipSource.length - chips.length;

  const emphasis = isLarge
    ? featured
      ? "border-blue-600 shadow-card-hover hover:border-blue-700"
      : "border-blue-600/40 hover:border-blue-600"
    : "";

  return (
    <article
      className={cn(cardSurface, spans[span], layoutClasses(project), emphasis)}
    >
      <ProjectVisual size={size} image={image} icon={icon} />

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-3",
          !isLarge && "md:max-lg:flex-none",
        )}
      >
        <div className="flex flex-wrap items-center gap-3">
          {badge ? <Chip tone={featured ? "accent" : "soft"}>{badge}</Chip> : null}
          <p className="font-tag text-xs font-normal leading-[1.6] text-ink-900">
            {category}
          </p>
        </div>

        <ProjectTitle title={title} link={link} />

        <p className="-mt-3 font-tag text-base font-normal leading-[1.6] text-ink-900">
          {tagline}
        </p>

        {size !== "small" ? (
          <p className={cn("text-justify", bodyText)}>{description}</p>
        ) : null}

        {highlights.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <Check
                  aria-hidden="true"
                  strokeWidth={2}
                  className="mt-1 size-4 shrink-0 text-blue-600"
                />
                <span className={bodyText}>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {note ? (
          <p className="font-body text-[13px] leading-[1.6] text-slate-600">{note}</p>
        ) : null}

        {details.length > 0 ? (
          <dl className="flex flex-col gap-1 font-body text-[13px] leading-[1.6] md:text-sm">
            {details.map((detail) => (
              <div key={detail.label} className="flex flex-wrap gap-x-2">
                <dt className="text-ink-900">{detail.label}:</dt>
                <dd className="text-slate-600">{detail.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {chips.length > 0 ? (
          <ul className="mt-auto flex flex-wrap gap-3">
            {chips.map((chip) => (
              <li key={chip}>
                <Chip>{chip}</Chip>
              </li>
            ))}
            {hiddenCount > 0 ? (
              <li>
                <Chip>{`+${hiddenCount}`}</Chip>
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </article>
  );
}