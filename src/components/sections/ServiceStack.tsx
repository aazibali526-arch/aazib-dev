import Image from "next/image";
import type { CSSProperties } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ServiceDetailPage } from "@/data/serviceDetails";
import type { TechItem } from "@/data/content";
import { cn } from "@/lib/utils";

type ServiceStackProps = ServiceDetailPage["stack"] & {
  motif: ServiceDetailPage["motif"];
};

function getLogoSource(item: Exclude<TechItem, { type: "wordmark" }>) {
  return item.hoverMode === "white" ? item.whiteLogo : item.logo;
}

function StackTile({ item, index }: { item: TechItem; index: number }) {
  return (
    <li
      style={{ "--i": index } as CSSProperties}
      className={cn(
        "stack-tile flex min-h-20 min-w-20 flex-1 basis-20 flex-col items-center justify-center gap-2",
        "rounded-btn border border-glass-cta-border px-2 py-3",
      )}
    >
      {"type" in item ? (
        <span className="tech-wordmark whitespace-nowrap font-body text-sm font-medium text-white">
          {item.name}
        </span>
      ) : (
        <>
          <Image
            src={getLogoSource(item)}
            alt=""
            width={100}
            height={44}
            unoptimized
            data-hover-mode={item.hoverMode}
            className="tech-logo h-7 w-12 object-contain"
          />
          <span className="font-tag text-xs leading-[1.4] text-on-glass">
            {item.name}
          </span>
        </>
      )}
    </li>
  );
}

export function ServiceStack({ intro, groups, motif }: ServiceStackProps) {
  return (
    <section
      aria-label="Technologies"
      data-motif={motif}
      className="bg-ink-950 px-5 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-300">
        <div className="mx-auto mb-6 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-8 lg:mb-10">
          <Eyebrow className="self-center">{intro.eyebrow}</Eyebrow>
          <h2 className="font-display text-[32px] font-semibold leading-[1.2] text-white md:text-4xl lg:text-[40px]">
            {intro.title}
          </h2>
          {intro.lead ? (
            <p className="font-body text-sm leading-[1.6] text-on-glass md:text-base lg:text-lg">
              {intro.lead}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <article
              key={group.title}
              className="relative rounded-card border border-glass-cta-border bg-linear-110 from-glass-cta-from to-glass-cta-to px-4 pb-4 pt-8 md:px-5 md:pb-5"
            >
              <h3 className="absolute left-4 top-0 flex -translate-y-1/2 items-center gap-2 rounded-pill border border-glass-cta-border bg-ink-950 px-4 py-1 font-display text-lg font-semibold leading-[1.3] text-white md:left-5">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-circle bg-blue-600"
                />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((item, index) => (
                  <StackTile key={item.name} item={item} index={index} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}