"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ProcessListProps {
  children: ReactNode;
}

const TRIGGER_RATIO = 0.4;
const ACTIVE_STEP_HYSTERESIS = 8;

export function ProcessList({ children }: ProcessListProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const steps = Array.from(
      list.querySelectorAll<HTMLLIElement>(":scope > li"),
    );
    if (steps.length === 0) return;

    let frame = 0;
    let activeIndex = 0;

    const update = () => {
      frame = 0;

      const triggerY = window.innerHeight * TRIGGER_RATIO;
      const centers = steps.map((step) => {
        const { top, height } = step.getBoundingClientRect();
        return top + height / 2;
      });
      const lastIndex = steps.length - 1;
      let progress = 0;

      for (let index = 0; index < lastIndex; index += 1) {
        const segmentLength = centers[index + 1] - centers[index];

        if (triggerY <= centers[index + 1]) {
          const segmentProgress =
            (triggerY - centers[index]) / Math.max(segmentLength, 1);
          progress = index + Math.min(1, Math.max(0, segmentProgress));
          break;
        }

        progress = index + 1;
      }

      while (
        activeIndex < lastIndex &&
        triggerY >= centers[activeIndex + 1] + ACTIVE_STEP_HYSTERESIS
      ) {
        activeIndex += 1;
      }

      while (
        activeIndex > 0 &&
        triggerY < centers[activeIndex] - ACTIVE_STEP_HYSTERESIS
      ) {
        activeIndex -= 1;
      }

      steps.forEach((step, index) => {
        if (index < lastIndex) {
          const fill = Math.min(1, Math.max(0, progress - index));
          step.style.setProperty("--fill", fill.toFixed(3));
        }

        const state =
          index < activeIndex
            ? "completed"
            : index === activeIndex
              ? "active"
              : "upcoming";

        if (step.dataset.state !== state) {
          step.dataset.state = state;
        }

        if (state === "active") {
          if (step.getAttribute("aria-current") !== "step") {
            step.setAttribute("aria-current", "step");
          }
        } else if (step.hasAttribute("aria-current")) {
          step.removeAttribute("aria-current");
        }
      });
    };

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative">
      {children}
    </ol>
  );
}