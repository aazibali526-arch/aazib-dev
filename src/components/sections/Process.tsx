import { ProcessList } from "@/components/sections/ProcessList";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { IconNode } from "@/components/ui/IconNode";
import { processSection, processSteps } from "@/data/process";
import type { ProcessStep } from "@/data/process";
import type { IntroContent } from "@/data/types";

interface ProcessProps {
  label?: string;
  intro?: IntroContent;
  steps?: ProcessStep[];
  background?: "base" | "alt";
}

export function Process({
  label = "How I Work",
  intro = processSection.intro,
  steps = processSteps,
  background,
}: ProcessProps) {
  return (
    <Section label={label} background={background}>
      <div className="grid gap-6 md:gap-8 lg:grid-cols-2 lg:gap-10">
        <SectionIntro
          {...intro}
          alignment="start"
          className="mb-0 md:mb-0 lg:mb-0"
        />
        <div className="max-w-3xl">
          <ProcessList>
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-state={index === 0 ? "active" : "upcoming"}
                aria-current={index === 0 ? "step" : undefined}
                className="process-step flex gap-3.5 pb-6 last:pb-0 md:gap-4 md:pb-7 lg:gap-4.5 lg:pb-8"
              >
                <IconNode
                  icon={step.icon}
                  variant="process"
                  className="process-icon pointer-events-none relative z-10"
                />
                <Reveal className="min-w-0">
                  <h3 className="flex min-h-(--node) items-center font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm font-normal leading-[1.6] text-slate-600 md:text-base lg:text-lg">
                    {step.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ProcessList>
        </div>
      </div>
    </Section>
  );
}