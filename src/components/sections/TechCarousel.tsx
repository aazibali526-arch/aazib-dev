"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { techSection, type TechItem } from "@/data/content";

const REPEATS = 3;

const slot =
  "flex h-7.5 w-26 shrink-0 items-center justify-center sm:max-lg:h-9.5 sm:max-lg:w-32.5 lg:h-11 lg:w-40";

const logoSize =
  "h-7.5 w-16.5 object-contain sm:max-lg:h-9.5 sm:max-lg:w-21 lg:h-11 lg:w-25";

function getLogoSource(item: Exclude<TechItem, { type: "wordmark" }>) {
  return item.hoverMode === "white" ? item.whiteLogo : item.logo;
}

function TechMark({ item, copy }: { item: TechItem; copy: number }) {
  if ("type" in item) {
    return (
      <span className="tech-wordmark whitespace-nowrap font-body text-sm font-medium text-white">
        {item.name}
      </span>
    );
  }

  return (
    <Image
      src={getLogoSource(item)}
      alt={copy === 0 ? item.name : ""}
      width={100}
      height={44}
      unoptimized
      data-hover-mode={item.hoverMode}
      className={`${logoSize} tech-logo`}
    />
  );
}

export function TechCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const { label: sectionLabel, categories } = techSection;
  const items = categories.flatMap(({ items: categoryItems }) => categoryItems);
  const repeated = Array.from({ length: REPEATS }, (_, copy) =>
    items.map((item) => ({ ...item, copy })),
  ).flat();

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;

    if (!track || !group) {
      return;
    }

    const updateDuration = () => {
      const groupWidth = group.getBoundingClientRect().width;

      if (groupWidth === 0) {
        return;
      }

      const pixelsPerSecond = Number.parseFloat(
        window.getComputedStyle(track).getPropertyValue("--marquee-speed"),
      );

      if (!Number.isFinite(pixelsPerSecond) || pixelsPerSecond <= 0) {
        throw new Error("Tech carousel speed must be a positive number.");
      }

      track.style.setProperty(
        "--marquee-duration",
        `${groupWidth / pixelsPerSecond}s`,
      );
    };

    const observer = new ResizeObserver(updateDuration);
    observer.observe(group);
    window.addEventListener("resize", updateDuration);
    updateDuration();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateDuration);
    };
  }, []);

  return (
    <section aria-label={sectionLabel} className="bg-ink-950">
      <div className="marquee-viewport overflow-hidden py-2 sm:py-3">
        <div ref={trackRef} className="marquee-track">
          <ul ref={groupRef} className="flex shrink-0" aria-label={sectionLabel}>
            {repeated.map((item, index) => (
              <li
                key={`${item.name}-${item.copy}-${index}`}
                aria-hidden={item.copy > 0 ? true : undefined}
                className={`${slot} ${item.copy > 0 ? "motion-reduce:hidden" : ""}`}
              >
                <TechMark item={item} copy={item.copy} />
              </li>
            ))}
          </ul>
          <ul
            aria-hidden="true"
            className="marquee-copy flex shrink-0 motion-reduce:hidden"
          >
            {repeated.map((item, index) => (
              <li key={`${item.name}-${item.copy}-${index}`} className={slot}>
                <TechMark item={item} copy={item.copy} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}