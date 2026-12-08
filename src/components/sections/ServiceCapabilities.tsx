import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { cardSurface } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import { IconNode } from "@/components/ui/IconNode";
import type { ServiceDetailPage } from "@/data/serviceDetails";
import { cn } from "@/lib/utils";

/*
 * Grid: 1 column on mobile, 2 on tablet, 3 on desktop.
 * Item 0 is the highlighted card and spans 2 columns on tablet and desktop.
 * The last card stretches to fill any leftover cells, so no row ends with a gap.
 */
function getSpans(count: number): string[] {
  return Array.from({ length: count }, (_, index) => {
    if (index === 0) {
      return "md:max-lg:col-span-2 lg:col-span-2";
    }

    if (index !== count - 1) {
      return "";
    }

    const tabletRest = (count - 1) % 2;
    const desktopRest = (count - 2) % 3;

    return cn(
      tabletRest === 1 && "md:max-lg:col-span-2",
      desktopRest === 1 && "lg:col-span-3",
      desktopRest === 2 && "lg:col-span-2",
    );
  });
}

export function ServiceCapabilities({
  intro,
  badge,
  items,
}: ServiceDetailPage["capabilities"]) {
  const spans = getSpans(items.length);

  return (
    <Section id="capabilities" label="Capabilities">
      <SectionIntro {...intro} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const featured = index === 0;

          return (
            <article
              key={item.title}
              className={cn(
                cardSurface,
                "group",
                spans[index],
                featured &&
                  "border-blue-600 shadow-card-hover hover:border-blue-700",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <IconNode icon={item.icon} variant="strength" hoverOnParent />
                {featured ? <Chip tone="accent">{badge}</Chip> : null}
              </div>

              <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
                {item.title}
              </h3>

              <p className="font-body text-[13px] leading-[1.6] text-slate-600 md:text-sm lg:text-base">
                {item.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <Chip tone={featured ? "soft" : "default"}>{tag}</Chip>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}