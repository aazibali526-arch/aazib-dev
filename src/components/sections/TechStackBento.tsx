"use client";

import { Terminal } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useId, useState, type CSSProperties, type MouseEvent } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StackVisualIcon } from "@/components/ui/StackVisualIcon";
import type { IntroContent } from "@/data/types";
import type { StackGroup, StackItem } from "@/data/techStack";
import { cn } from "@/lib/utils";

export interface TechStackBentoProps {
  id?: string;
  motif?: string;
  defaultSummary: string;
  intro: IntroContent;
  groups: StackGroup[];
}

const easeSmooth = [0.4, 0, 0.2, 1] as const;

function StackTile({
  item,
  isActive,
  onHoverStart,
  onHoverEnd,
  onTogglePin,
}: {
  item: StackItem;
  isActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onTogglePin: () => void;
}) {
  return (
    <li className="flex grow basis-full sm:basis-[calc(50%-0.3125rem)]">
      <button
        type="button"
        data-active={isActive}
        aria-pressed={isActive}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        onClick={onTogglePin}
        className={cn(
          "group/tile flex h-full w-full cursor-pointer items-center gap-3 rounded-btn border px-3 py-2.5 text-left transition-[border-color,background-color,transform,box-shadow] duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
          isActive
            ? "-translate-y-0.5 border-blue-600/70 bg-blue-600/12 shadow-[0_8px_20px_rgba(42,91,176,0.18)]"
            : "border-white/8 bg-white/3 hover:-translate-y-0.5 hover:border-blue-600/50 hover:bg-blue-600/8",
        )}
      >
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-btn border transition-colors duration-300 ease-smooth",
            isActive
              ? "border-blue-600/50 bg-ink-950"
              : "border-white/8 bg-ink-950/90 group-hover/tile:border-blue-600/40",
          )}
        >
          <StackVisualIcon
            visual={item.visual}
            tone="dark"
            isActive={isActive}
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-sm font-semibold leading-[1.3] text-white">
            {item.name}
          </span>
          <span
            className={cn(
              "mt-0.5 block truncate font-mono text-[11px] leading-[1.3] transition-colors duration-300 ease-smooth",
              isActive
                ? "text-code-accent"
                : "text-code-title group-hover/tile:text-on-glass",
            )}
          >
            {item.role}
          </span>
        </span>
      </button>
    </li>
  );
}

function StackLayerCard({
  group,
  index,
  activeItemName,
  onHoverItem,
  onLeaveItem,
  onTogglePin,
}: {
  group: StackGroup;
  index: number;
  activeItemName: string | null;
  onHoverItem: (item: StackItem) => void;
  onLeaveItem: () => void;
  onTogglePin: (item: StackItem) => void;
}) {
  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: easeSmooth,
      }}
      onMouseMove={handlePointerMove}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "0%",
        } as CSSProperties
      }
      className="group/card relative flex h-full flex-col overflow-hidden rounded-card border border-code-border bg-[#161C26]/95 p-5 transition-colors duration-300 ease-smooth hover:border-blue-600/45 md:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-smooth group-hover/card:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--spot-x) var(--spot-y), rgba(42, 91, 176, 0.14), transparent 65%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-600/50 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
      />

      <div className="relative z-10 flex flex-1 flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-btn border border-blue-600/35 bg-blue-600/12 px-2 py-0.5 font-mono text-xs font-medium text-code-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-lg font-semibold leading-[1.3] text-white md:text-xl">
              {group.title}
            </h3>
          </div>
          <span className="shrink-0 font-mono text-xs text-code-title">
            {group.items.length} tools
          </span>
        </div>

        <p className="font-body text-[13px] leading-[1.6] text-on-glass/80 md:text-sm">
          {group.summary}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2.5 pt-1">
          {group.items.map((item) => (
            <StackTile
              key={item.name}
              item={item}
              isActive={activeItemName === item.name}
              onHoverStart={() => onHoverItem(item)}
              onHoverEnd={onLeaveItem}
              onTogglePin={() => onTogglePin(item)}
            />
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

/** Interactive dark architectural bento grid displaying grouped technologies and live tool briefs. */
export function TechStackBento({
  id,
  motif,
  defaultSummary,
  intro,
  groups,
}: TechStackBentoProps) {
  const headingId = useId();
  const [pinnedItem, setPinnedItem] = useState<StackItem | null>(null);
  const [hoveredItem, setHoveredItem] = useState<StackItem | null>(null);

  const inspectedItem = hoveredItem ?? pinnedItem;

  const handleTogglePin = (item: StackItem) => {
    setPinnedItem((current) => (current?.name === item.name ? null : item));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id={id}
        aria-labelledby={headingId}
        data-motif={motif}
        className="relative overflow-hidden border-y border-code-border bg-ink-950 px-5 py-14 md:px-8 md:py-18 lg:px-10 lg:py-22"
      >
        <div
          aria-hidden="true"
          className="stack-backdrop pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-300">
          <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-10">
            {intro.eyebrow ? (
              <Eyebrow className="self-center">{intro.eyebrow}</Eyebrow>
            ) : null}
            <h2
              id={headingId}
              className="font-display text-[32px] font-semibold leading-[1.2] text-white md:text-4xl lg:text-[40px]"
            >
              {intro.title}
            </h2>
            {intro.lead ? (
              <p className="font-body text-sm leading-[1.6] text-on-glass md:text-base lg:text-lg">
                {intro.lead}
              </p>
            ) : null}
          </div>

          <div
            aria-live="polite"
            className="mb-6 flex min-h-13 items-center justify-between gap-3 rounded-card border border-code-border bg-code-bg/90 px-4 py-3"
          >
            <div className="flex min-w-0 items-start gap-3 md:items-center">
              <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-btn border border-blue-600/40 bg-blue-600/15 text-code-accent md:mt-0">
                <Terminal size={13} aria-hidden="true" />
              </span>
              <AnimatePresence mode="wait" initial={false}>
                {inspectedItem ? (
                  <motion.p
                    key={inspectedItem.name}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: easeSmooth }}
                    className="font-body text-xs leading-[1.55] text-on-glass md:text-sm"
                  >
                    <span className="font-display font-semibold text-white">
                      {inspectedItem.name}
                    </span>
                    <span className="mx-2 font-mono text-xs text-code-accent">
                      [{inspectedItem.role}]
                    </span>
                    {inspectedItem.detail}
                  </motion.p>
                ) : (
                  <motion.p
                    key="default"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: easeSmooth }}
                    className="font-body text-xs leading-[1.55] text-code-title md:text-sm"
                  >
                    {defaultSummary}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {pinnedItem ? (
              <button
                type="button"
                onClick={() => setPinnedItem(null)}
                className="shrink-0 cursor-pointer rounded-pill border border-code-border px-2.5 py-1 font-mono text-[11px] text-code-title transition-colors hover:border-blue-600/50 hover:text-white"
              >
                Clear
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
            {groups.map((group, index) => (
              <StackLayerCard
                key={group.id}
                group={group}
                index={index}
                activeItemName={inspectedItem?.name ?? null}
                onHoverItem={setHoveredItem}
                onLeaveItem={() => setHoveredItem(null)}
                onTogglePin={handleTogglePin}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
