import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { cardSurface } from "@/components/ui/cardStyles";
import { Chip } from "@/components/ui/Chip";
import { IconNode } from "@/components/ui/IconNode";
import type { ServiceDetailPage } from "@/data/serviceDetails";
import { cn } from "@/lib/utils";

/*
 * Flex-wrap with grow: any card that ends up alone or short on its row
 * stretches to fill it, so no row ever has an empty cell.
 * Mobile: 1 per row. Tablet: 2 per row. Desktop: 3 per row.
 * The first (featured) card takes the full row on tablet and 2 of 3 columns on desktop.
 */
export function ServiceCapabilities({
  intro,
  badge,
  items,
}: ServiceDetailPage["capabilities"]) {
  return (
    <Section id="capabilities" label="Capabilities">
      <SectionIntro {...intro} />
      <ul className="flex flex-wrap gap-4">
        {items.map((item, index) => {
          const featured = index === 0;

          return (
            <li
              key={item.title}
              className={cn(
                "flex grow basis-full md:basis-[calc(50%-0.5rem)] lg:basis-[calc((100%-2rem)/3)]",
                featured && "md:basis-full lg:basis-[calc((200%-1rem)/3)]",
              )}
            >
              <article
                className={cn(
                  cardSurface,
                  "group w-full",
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
            </li>
          );
        })}
      </ul>
    </Section>
  );
}