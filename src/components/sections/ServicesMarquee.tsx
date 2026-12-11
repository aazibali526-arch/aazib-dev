"use client";

import { ArrowRight, BrainCircuit, Globe, Smartphone } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import type { ServiceDetail } from "@/data/content";
import { cn } from "@/lib/utils";

interface ServicesMarqueeProps {
  details?: ServiceDetail[];
  items?: string[];
}

interface ServiceTrack {
  slug: string;
  label: string;
  title: string;
  points: string[];
}

const easeSmooth = [0.4, 0, 0.2, 1] as const;
const CYCLE_INTERVAL_MS = 5400;

const trackMeta: Record<string, { label: string; title: string }> = {
  "web-development": {
    label: "Web Development",
    title: "Web & Full-Stack Engineering",
  },
  "mobile-app-development": {
    label: "Mobile Apps",
    title: "Cross-Platform Mobile Apps",
  },
  "ai-llm-solutions": {
    label: "AI & LLMs",
    title: "AI Systems & Automation",
  },
};

function buildTracks(
  details?: ServiceDetail[],
  fallbackItems?: string[],
): ServiceTrack[] {
  if (details && details.length > 0) {
    return details.map((detail, index) => {
      const meta = trackMeta[detail.slug] ?? {
        label: `Service ${index + 1}`,
        title: `Service ${index + 1}`,
      };
      return {
        slug: detail.slug,
        label: meta.label,
        title: meta.title,
        points: detail.points,
      };
    });
  }

  const items = fallbackItems ?? [];
  const half = Math.ceil(items.length / 2);
  return [
    {
      slug: "web-development",
      label: "Web Development",
      title: "Web & Full-Stack Engineering",
      points: items.slice(0, half),
    },
    {
      slug: "ai-llm-solutions",
      label: "AI & LLMs",
      title: "AI Systems & Automation",
      points: items.slice(half),
    },
  ].filter((t) => t.points.length > 0);
}

function WebWireframe({
  highlightedIndex,
  reducedMotion,
}: {
  highlightedIndex: number | null;
  reducedMotion: boolean;
}) {
  const isNavActive = highlightedIndex === 1 || highlightedIndex === 4;
  const isHeroActive = highlightedIndex === 0 || highlightedIndex === 5;
  const isApiActive = highlightedIndex === 2;
  const isDbActive = highlightedIndex === 3;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-card border border-code-border bg-code-bg">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-code-border px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-circle bg-dot-red" />
          <span className="size-2.5 rounded-circle bg-dot-yellow" />
          <span className="size-2.5 rounded-circle bg-dot-green" />
        </div>
        <div className="h-3 w-28 rounded-pill bg-white/8" />
        <Globe size={13} className="text-code-accent" aria-hidden="true" />
      </div>

      {/* App Layout Wireframe */}
      <div className="flex flex-1 gap-3 p-3.5">
        {/* Sidebar Rail */}
        <div
          className={cn(
            "flex w-12 shrink-0 flex-col gap-2 rounded-btn border p-2 transition-colors duration-300",
            isNavActive
              ? "border-code-accent/65 bg-blue-600/15"
              : "border-code-border bg-ink-900/70",
          )}
        >
          <span className="h-2.5 w-full rounded-btn bg-blue-600/50" />
          <span className="h-2 w-4/5 rounded-btn bg-white/12" />
          <span className="h-2 w-full rounded-btn bg-white/12" />
          <span className="h-2 w-3/5 rounded-btn bg-white/12" />
          <span className="mt-auto h-4 w-full rounded-btn bg-white/10" />
        </div>

        {/* Main Workspace */}
        <div className="flex flex-1 flex-col gap-2.5">
          <div
            className={cn(
              "relative overflow-hidden rounded-btn border p-3 transition-colors duration-300",
              isHeroActive
                ? "border-code-accent/65 bg-blue-600/15"
                : "border-code-border bg-ink-900/70",
            )}
          >
            {!reducedMotion ? (
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%" }}
                animate={{ x: "220%" }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: easeSmooth,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white/8 to-transparent"
              />
            ) : null}
            <div className="h-2.5 w-2/5 rounded-btn bg-code-accent/65" />
            <div className="mt-2 h-2 w-4/5 rounded-btn bg-white/15" />
            <div className="mt-1.5 h-2 w-3/5 rounded-btn bg-white/10" />
          </div>

          <div className="grid flex-1 grid-cols-2 gap-2.5">
            <div
              className={cn(
                "flex flex-col justify-between rounded-btn border p-2.5 transition-colors duration-300",
                isApiActive
                  ? "border-code-accent/65 bg-blue-600/15"
                  : "border-code-border bg-ink-900/70",
              )}
            >
              <span className="h-2 w-1/2 rounded-btn bg-code-accent/55" />
              <div className="space-y-1.5">
                <span className="block h-1.5 w-full rounded-btn bg-white/15" />
                <span className="block h-1.5 w-4/5 rounded-btn bg-white/10" />
              </div>
            </div>

            <div
              className={cn(
                "flex flex-col justify-between rounded-btn border p-2.5 transition-colors duration-300",
                isDbActive
                  ? "border-code-accent/65 bg-blue-600/15"
                  : "border-code-border bg-ink-900/70",
              )}
            >
              <span className="h-2 w-1/2 rounded-btn bg-blue-600/60" />
              <div className="space-y-1.5">
                <span className="block h-1.5 w-full rounded-btn bg-white/15" />
                <span className="block h-1.5 w-3/4 rounded-btn bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileWireframe({
  highlightedIndex,
  reducedMotion,
}: {
  highlightedIndex: number | null;
  reducedMotion: boolean;
}) {
  const isUiActive = highlightedIndex === 0 || highlightedIndex === 1;
  const isSyncActive = highlightedIndex === 2 || highlightedIndex === 3;
  const isOptActive = highlightedIndex === 4;

  return (
    <div className="flex h-full items-center justify-center gap-3.5 overflow-hidden rounded-card border border-code-border bg-code-bg p-3.5">
      {/* Mobile Device Frame */}
      <div
        className={cn(
          "flex h-full w-36 shrink-0 flex-col justify-between rounded-card border p-2.5 transition-colors duration-300",
          isUiActive
            ? "border-code-accent/65 bg-blue-600/12"
            : "border-code-border bg-ink-900/80",
        )}
      >
        <div className="mx-auto h-1.5 w-10 rounded-pill bg-white/18" />

        <div className="flex flex-1 flex-col justify-center gap-2 py-2">
          <div className="rounded-btn border border-code-border bg-code-bg p-2">
            <span className="block h-2 w-3/5 rounded-btn bg-code-accent/65" />
            <span className="mt-1.5 block h-1.5 w-full rounded-btn bg-white/12" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <span className="h-8 rounded-btn border border-code-border bg-code-bg" />
            <span className="h-8 rounded-btn border border-code-border bg-code-bg" />
          </div>
        </div>

        <div className="flex items-center justify-around border-t border-code-border pt-2">
          <span className="size-2 rounded-circle bg-code-accent" />
          <span className="size-2 rounded-circle bg-white/20" />
          <span className="size-2 rounded-circle bg-white/20" />
        </div>
      </div>

      {/* Companion API & Performance Stack */}
      <div className="flex h-full flex-1 flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between border-b border-code-border pb-2">
          <span className="h-2 w-16 rounded-btn bg-white/20" />
          <Smartphone
            size={13}
            className="text-code-accent"
            aria-hidden="true"
          />
        </div>

        <div
          className={cn(
            "relative flex flex-1 flex-col justify-center gap-2 overflow-hidden rounded-btn border p-2.5 transition-colors duration-300",
            isSyncActive
              ? "border-code-accent/65 bg-blue-600/15"
              : "border-code-border bg-ink-900/70",
          )}
        >
          {!reducedMotion ? (
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: easeSmooth,
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-code-accent/15 to-transparent"
            />
          ) : null}
          <span className="h-2 w-1/2 rounded-btn bg-code-accent/60" />
          <span className="h-1.5 w-full rounded-btn bg-white/15" />
          <span className="h-1.5 w-3/4 rounded-btn bg-white/10" />
        </div>

        <div
          className={cn(
            "flex items-center gap-2 rounded-btn border px-2.5 py-2 transition-colors duration-300",
            isOptActive
              ? "border-code-accent/65 bg-blue-600/15"
              : "border-code-border bg-ink-900/70",
          )}
        >
          <span className="size-2 rounded-circle bg-dot-green" />
          <span className="h-1.5 flex-1 rounded-btn bg-white/18" />
        </div>
      </div>
    </div>
  );
}

function AiWireframe({
  highlightedIndex,
  reducedMotion,
}: {
  highlightedIndex: number | null;
  reducedMotion: boolean;
}) {
  const isModelActive = highlightedIndex === 0 || highlightedIndex === 1;
  const isPipelineActive = highlightedIndex === 2 || highlightedIndex === 3;
  const isOutputActive = highlightedIndex === 4 || highlightedIndex === 5;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-card border border-code-border bg-code-bg">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-code-border px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-circle bg-code-accent" />
          <span className="h-2 w-24 rounded-btn bg-white/18" />
        </div>
        <BrainCircuit
          size={14}
          className="text-code-accent"
          aria-hidden="true"
        />
      </div>

      {/* Pipeline Blocks */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
        {/* Prompt / Model Input */}
        <div
          className={cn(
            "flex items-center gap-2.5 rounded-btn border px-3 py-2.5 transition-colors duration-300",
            isModelActive
              ? "border-code-accent/65 bg-blue-600/15"
              : "border-code-border bg-ink-900/70",
          )}
        >
          <span className="size-2.5 shrink-0 rounded-circle bg-blue-600" />
          <span className="h-2 flex-1 rounded-btn bg-white/20" />
          <span className="h-4 w-10 rounded-btn bg-blue-600/40" />
        </div>

        {/* Connector Pulse */}
        <div className="relative mx-auto h-4 w-px bg-code-border">
          {!reducedMotion ? (
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: easeSmooth,
              }}
              className="absolute -left-0.5 top-0 size-1.5 rounded-circle bg-code-accent"
            />
          ) : null}
        </div>

        {/* Retrieval & Agent Steps */}
        <div className="grid grid-cols-2 gap-2.5">
          <div
            className={cn(
              "rounded-btn border p-2.5 transition-colors duration-300",
              isPipelineActive
                ? "border-code-accent/65 bg-blue-600/15"
                : "border-code-border bg-ink-900/70",
            )}
          >
            <span className="block h-2 w-1/2 rounded-btn bg-code-accent/60" />
            <span className="mt-2 block h-1.5 w-full rounded-btn bg-white/12" />
          </div>
          <div
            className={cn(
              "rounded-btn border p-2.5 transition-colors duration-300",
              isPipelineActive
                ? "border-code-accent/65 bg-blue-600/15"
                : "border-code-border bg-ink-900/70",
            )}
          >
            <span className="block h-2 w-2/5 rounded-btn bg-blue-600/65" />
            <span className="mt-2 block h-1.5 w-4/5 rounded-btn bg-white/12" />
          </div>
        </div>

        {/* Structured Response */}
        <div
          className={cn(
            "flex flex-col gap-1.5 rounded-btn border p-3 transition-colors duration-300",
            isOutputActive
              ? "border-code-accent/65 bg-blue-600/15"
              : "border-code-border bg-ink-900/70",
          )}
        >
          <span className="h-2 w-4/5 rounded-btn bg-white/18" />
          <span className="h-2 w-3/5 rounded-btn bg-white/12" />
        </div>
      </div>
    </div>
  );
}

/** 3D depth-shuffling stack of interactive Web, Mobile, and AI architecture panes. */
function DepthArchitectureStack({
  tracks,
  activeIndex,
  highlightedIndex,
  onSelectTrack,
  reducedMotion,
}: {
  tracks: ServiceTrack[];
  activeIndex: number;
  highlightedIndex: number | null;
  onSelectTrack: (index: number) => void;
  reducedMotion: boolean;
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 26,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const renderWireframe = (slug: string, isFront: boolean) => {
    const activePoint = isFront ? highlightedIndex : null;
    if (slug === "mobile-app-development") {
      return (
        <MobileWireframe
          highlightedIndex={activePoint}
          reducedMotion={reducedMotion}
        />
      );
    }
    if (slug === "ai-llm-solutions") {
      return (
        <AiWireframe
          highlightedIndex={activePoint}
          reducedMotion={reducedMotion}
        />
      );
    }
    return (
      <WebWireframe
        highlightedIndex={activePoint}
        reducedMotion={reducedMotion}
      />
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative mx-auto w-full max-w-md pt-8 pb-2"
    >
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-64 w-full sm:h-72"
      >
        {tracks.map((track, index) => {
          const offset =
            (index - activeIndex + tracks.length) % tracks.length;
          const isFront = offset === 0;
          const yOffset = offset * -18;
          const scale = 1 - offset * 0.055;
          const opacity = isFront ? 1 : offset === 1 ? 0.62 : 0.34;
          const zIndex = tracks.length - offset;

          return (
            <motion.div
              key={track.slug}
              role={isFront ? undefined : "button"}
              tabIndex={isFront ? undefined : 0}
              aria-label={isFront ? undefined : `Show ${track.label}`}
              onClick={() => {
                if (!isFront) onSelectTrack(index);
              }}
              onKeyDown={(event) => {
                if (!isFront && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onSelectTrack(index);
                }
              }}
              animate={{
                y: yOffset,
                scale,
                opacity,
                zIndex,
              }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
              }}
              className={cn(
                "absolute inset-0 origin-top rounded-card shadow-card-hover",
                isFront
                  ? "ring-1 ring-blue-600/35"
                  : "cursor-pointer hover:opacity-85",
              )}
            >
              {renderWireframe(track.slug, isFront)}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

/** Clean, editorial 3D-layered Service Architecture showcase for the main Services page. */
export function ServicesMarquee({ details, items }: ServicesMarqueeProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const tracks = buildTracks(details, items);

  const [activeIndex, setActiveIndex] = useState(0);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = activeIndex % Math.max(tracks.length, 1);
  const activeTrack = tracks[safeIndex];

  useEffect(() => {
    if (prefersReducedMotion || isPaused || tracks.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % tracks.length);
      setHighlightedIndex(null);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, tracks.length]);

  if (!activeTrack) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="What I build"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setHighlightedIndex(null);
        }}
        className="relative overflow-hidden border-y border-code-border bg-ink-950 px-5 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="stack-backdrop pointer-events-none absolute inset-0 opacity-65"
        />

        <div className="relative z-10 mx-auto max-w-300">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Clean Service Switcher & Deliverables */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div
                role="tablist"
                aria-label="Service areas"
                className="flex flex-wrap gap-2"
              >
                {tracks.map((track, index) => {
                  const isSelected = index === safeIndex;
                  return (
                    <button
                      key={track.slug}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setActiveIndex(index);
                        setHighlightedIndex(null);
                      }}
                      className={cn(
                        "relative cursor-pointer overflow-hidden rounded-btn border px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-[13px]",
                        isSelected
                          ? "border-blue-600/80 text-white"
                          : "border-code-border bg-code-bg/80 text-code-title hover:border-blue-600/40 hover:text-on-glass",
                      )}
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="services-showcase-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                          aria-hidden="true"
                          className="absolute inset-0 bg-blue-600/22"
                        />
                      ) : null}
                      <span className="relative z-10">{track.label}</span>

                      {isSelected && !isPaused && !prefersReducedMotion ? (
                        <motion.span
                          key={`progress-${safeIndex}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: CYCLE_INTERVAL_MS / 1000,
                            ease: "linear",
                          }}
                          className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-code-accent"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTrack.slug}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: easeSmooth }}
                  className="flex flex-col gap-4"
                >
                  <h2 className="font-display text-2xl font-semibold leading-[1.2] text-white md:text-[32px]">
                    {activeTrack.title}
                  </h2>

                  <ul className="flex flex-wrap gap-2.5">
                    {activeTrack.points.map((point, index) => {
                      const isActive = highlightedIndex === index;
                      return (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.24,
                            delay: index * 0.035,
                            ease: easeSmooth,
                          }}
                          className="flex grow basis-full sm:basis-[calc(50%-0.3125rem)]"
                        >
                          <Link
                            href={`/services/${activeTrack.slug}`}
                            onMouseEnter={() => setHighlightedIndex(index)}
                            onMouseLeave={() => setHighlightedIndex(null)}
                            onFocus={() => {
                              setIsPaused(true);
                              setHighlightedIndex(index);
                            }}
                            onBlur={() => {
                              setIsPaused(false);
                              setHighlightedIndex(null);
                            }}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-btn border px-3.5 py-2.5 transition-[border-color,background-color,transform] duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                              isActive
                                ? "-translate-y-0.5 border-code-accent/70 bg-blue-600/15"
                                : "border-code-border bg-code-bg/85 hover:-translate-y-0.5 hover:border-blue-600/55 hover:bg-blue-600/10",
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "size-1.5 shrink-0 rounded-circle transition-colors duration-200",
                                isActive ? "bg-code-accent" : "bg-blue-600",
                              )}
                            />
                            <span className="font-body text-[13px] leading-[1.5] text-on-glass md:text-sm">
                              {point}
                            </span>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <div className="pt-1">
                    <Link
                      href={`/services/${activeTrack.slug}`}
                      className="group/cta inline-flex min-h-11 items-center gap-2 font-mono text-sm font-medium text-code-accent transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Explore {activeTrack.label}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/cta:translate-x-1"
                      />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Interactive 3D Depth Stack */}
            <div className="lg:col-span-5">
              <DepthArchitectureStack
                tracks={tracks}
                activeIndex={safeIndex}
                highlightedIndex={highlightedIndex}
                onSelectTrack={(index) => {
                  setActiveIndex(index);
                  setHighlightedIndex(null);
                }}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
