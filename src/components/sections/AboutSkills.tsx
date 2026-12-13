"use client";

import { Terminal, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { StackVisualIcon } from "@/components/ui/StackVisualIcon";
import type { AboutPage } from "@/data/content";
import type { StackGroup, StackItem } from "@/data/techStack";
import { cn } from "@/lib/utils";

const easeSmooth = [0.4, 0, 0.2, 1] as const;

interface InspectedEntry {
  item: StackItem;
  groupId: string;
}

function getTileGridLayout(count: number) {
  if (count % 3 === 0) {
    return {
      isFlexFallback: false,
      container: "grid grid-cols-2 gap-2.5 lg:grid-cols-3",
      item: "",
    };
  }

  if (count % 2 === 0) {
    return {
      isFlexFallback: false,
      container: "grid grid-cols-2 gap-2.5",
      item: "",
    };
  }

  return {
    isFlexFallback: true,
    container: "flex flex-wrap gap-2.5",
    item: "flex grow basis-[calc(50%-0.3125rem)] lg:basis-[calc((100%-1.25rem)/3)]",
  };
}

function TechTile({
  item,
  index,
  isActive,
  isPinned,
  wrapperClass,
  onInspectStart,
  onInspectEnd,
  onTogglePin,
}: {
  item: StackItem;
  index: number;
  isActive: boolean;
  isPinned: boolean;
  wrapperClass?: string;
  onInspectStart: () => void;
  onInspectEnd: () => void;
  onTogglePin: () => void;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.03, 0.18),
        ease: easeSmooth,
      }}
      className={cn("min-w-0", wrapperClass)}
    >
      <button
        type="button"
        data-active={isActive}
        aria-pressed={isPinned}
        onMouseEnter={onInspectStart}
        onMouseLeave={onInspectEnd}
        onFocus={onInspectStart}
        onBlur={onInspectEnd}
        onClick={onTogglePin}
        className={cn(
          "group/tool relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-btn border px-2.5 py-3.5 text-center transition-[border-color,background-color,box-shadow,transform] duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
          isPinned
            ? "-translate-y-0.5 border-blue-600 bg-white shadow-card-hover"
            : isActive
              ? "-translate-y-0.5 border-blue-600/45 bg-white shadow-card"
              : "border-border bg-surface-50/75 hover:-translate-y-0.5 hover:border-blue-600/40 hover:bg-white hover:shadow-card",
        )}
      >
        {isPinned ? (
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 size-1.5 rounded-circle bg-blue-600"
          />
        ) : null}

        <span className="flex h-6 items-center justify-center">
          <StackVisualIcon
            visual={item.visual}
            tone="light"
            iconSize={22}
            isActive={isActive}
          />
        </span>

        <span
          className={cn(
            "w-full font-display text-xs font-semibold leading-[1.3] transition-colors duration-200 sm:text-[13px]",
            isActive ? "text-blue-700" : "text-ink-900",
          )}
        >
          {item.name}
        </span>
      </button>
    </motion.li>
  );
}

function BlueprintCell({
  group,
  index,
  totalGroups,
  inspectedEntry,
  pinnedEntry,
  onInspectStart,
  onInspectEnd,
  onTogglePin,
  onClearPin,
}: {
  group: StackGroup;
  index: number;
  totalGroups: number;
  inspectedEntry: InspectedEntry | null;
  pinnedEntry: InspectedEntry | null;
  onInspectStart: (item: StackItem) => void;
  onInspectEnd: () => void;
  onTogglePin: (item: StackItem) => void;
  onClearPin: () => void;
}) {
  const tileLayout = getTileGridLayout(group.items.length);
  const isOddTrailing = totalGroups % 2 === 1 && index === totalGroups - 1;
  const isLeftCol = index % 2 === 0 && !isOddTrailing;
  const lastRowStart = totalGroups % 2 === 0 ? totalGroups - 2 : totalGroups - 1;
  const hasBottomOnMd = index < lastRowStart;
  const hasBottomOnMobile = index < totalGroups - 1;

  const pinnedInThisCell =
    pinnedEntry?.groupId === group.id ? pinnedEntry.item : null;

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
    <article
      onMouseMove={handlePointerMove}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "0%",
        } as CSSProperties
      }
      className={cn(
        "group/cell relative flex flex-col gap-4 overflow-hidden bg-white p-4 md:p-6 lg:p-7",
        isOddTrailing && "md:col-span-2",
        isLeftCol && "md:border-r md:border-border",
        hasBottomOnMobile && "border-b border-border",
        !hasBottomOnMd && "md:border-b-0",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-smooth [@media(hover:hover)]:group-hover/cell:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x) var(--spot-y), rgba(42, 91, 176, 0.045), transparent 65%)",
        }}
      />

      <div className="relative z-10 flex items-center gap-2.5">
        <span className="font-mono text-xs font-medium text-blue-700 transition-colors duration-300 group-hover/cell:text-blue-600">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="h-3 w-px bg-border-strong" aria-hidden="true" />
        <h3 className="font-display text-base font-semibold leading-[1.3] text-ink-900 md:text-lg">
          {group.title}
        </h3>
      </div>

      <ul className={cn("relative z-10", tileLayout.container)}>
        {group.items.map((item, itemIndex) => {
          const isPinned =
            pinnedEntry?.groupId === group.id &&
            pinnedEntry.item.name === item.name;
          const isActive =
            inspectedEntry?.groupId === group.id &&
            inspectedEntry.item.name === item.name;

          return (
            <TechTile
              key={item.name}
              item={item}
              index={itemIndex}
              isActive={isActive}
              isPinned={isPinned}
              wrapperClass={
                tileLayout.isFlexFallback ? tileLayout.item : undefined
              }
              onInspectStart={() => onInspectStart(item)}
              onInspectEnd={onInspectEnd}
              onTogglePin={() => onTogglePin(item)}
            />
          );
        })}
      </ul>

      <AnimatePresence initial={false}>
        {pinnedInThisCell ? (
          <motion.div
            key={pinnedInThisCell.name}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: easeSmooth }}
            className="relative z-10 overflow-hidden md:hidden"
          >
            <div className="flex items-start justify-between gap-2.5 rounded-btn border border-blue-600/25 bg-surface-50 px-3 py-2.5">
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium text-blue-700">
                  {pinnedInThisCell.role}
                </p>
                <p className="mt-0.5 font-body text-[13px] leading-[1.55] text-slate-600">
                  {pinnedInThisCell.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={onClearPin}
                aria-label={`Close ${pinnedInThisCell.name} details`}
                className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-btn border border-border bg-white text-slate-600"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

/** Minimal architectural blueprint grid for the About page Tech Stack section. */
export function AboutSkills({ intro, groups }: AboutPage["skills"]) {
  const [hoveredEntry, setHoveredEntry] = useState<InspectedEntry | null>(null);
  const [pinnedEntry, setPinnedEntry] = useState<InspectedEntry | null>(null);

  const inspectedEntry = hoveredEntry ?? pinnedEntry;
  const totalTools = groups.reduce((sum, group) => sum + group.items.length, 0);

  useEffect(() => {
    if (!pinnedEntry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPinnedEntry(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pinnedEntry]);

  const handleTogglePin = (group: StackGroup, item: StackItem) => {
    setPinnedEntry((current) =>
      current?.item.name === item.name && current.groupId === group.id
        ? null
        : { item, groupId: group.id },
    );
  };

  return (
    <Section id="expertise" label="Skills" background="alt">
      <SectionIntro {...intro} />

      <MotionConfig reducedMotion="never">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: easeSmooth }}
          className="overflow-hidden rounded-card border border-border-strong bg-white shadow-card"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {groups.map((group, index) => (
              <BlueprintCell
                key={group.id}
                group={group}
                index={index}
                totalGroups={groups.length}
                inspectedEntry={inspectedEntry}
                pinnedEntry={pinnedEntry}
                onInspectStart={(item) =>
                  setHoveredEntry({ item, groupId: group.id })
                }
                onInspectEnd={() => setHoveredEntry(null)}
                onTogglePin={(item) => handleTogglePin(group, item)}
                onClearPin={() => setPinnedEntry(null)}
              />
            ))}
          </div>

          <div
            aria-live="polite"
            className="flex min-h-12 items-center justify-between gap-3 border-t border-code-border bg-code-bg px-4 py-3 text-code-text md:px-6"
          >
            <div className="flex min-w-0 items-start gap-2.5 md:items-center">
              <Terminal
                size={14}
                aria-hidden="true"
                className="mt-1 shrink-0 text-code-accent md:mt-0"
              />

              <AnimatePresence mode="wait" initial={false}>
                {inspectedEntry ? (
                  <motion.p
                    key={`${inspectedEntry.groupId}-${inspectedEntry.item.name}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.16, ease: easeSmooth }}
                    className="font-body text-[13px] leading-[1.55] text-on-glass md:text-sm"
                  >
                    <span className="font-display font-semibold text-white">
                      {inspectedEntry.item.name}
                    </span>
                    <span className="mx-2 font-mono text-xs text-code-accent">
                      [{inspectedEntry.item.role}]
                    </span>
                    {inspectedEntry.item.detail}
                  </motion.p>
                ) : (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.16, ease: easeSmooth }}
                    className="font-mono text-xs leading-[1.55] text-code-title md:text-[13px]"
                  >
                    {String(groups.length).padStart(2, "0")} layers ·{" "}
                    {totalTools} technologies — hover or select any tool to
                    inspect
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {pinnedEntry ? (
              <button
                type="button"
                onClick={() => setPinnedEntry(null)}
                className="shrink-0 cursor-pointer rounded-pill border border-code-border px-2.5 py-0.5 font-mono text-xs text-code-text transition-colors hover:border-code-accent/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Clear
              </button>
            ) : null}
          </div>
        </motion.div>
      </MotionConfig>
    </Section>
  );
}
