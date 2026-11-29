import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  title: string;
  eyebrow?: string;
  lead?: string;
  alignment?: "center" | "start";
  headingLevel?: "h2" | "h3";
  className?: string;
}

const alignmentStyles = {
  center: {
    intro: "mx-auto items-center text-center",
    eyebrow: "self-center",
    content: "",
  },
  start: {
    intro: "mx-0 items-start text-left",
    eyebrow: "self-start",
    content: "w-full",
  },
} as const;

export function SectionIntro({
  title,
  eyebrow,
  lead,
  alignment = "center",
  headingLevel: Heading = "h2",
  className,
}: SectionIntroProps) {
  const styles = alignmentStyles[alignment];

  return (
    <div
      className={cn(
        "mb-6 flex max-w-3xl flex-col gap-4 md:mb-8 lg:mb-10",
        styles.intro,
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow tone="light" className={styles.eyebrow}>
          {eyebrow}
        </Eyebrow>
      ) : null}

      <Heading
        className={cn(
          "font-display text-[32px] font-semibold leading-[1.2] text-ink-900 md:text-4xl lg:text-[40px]",
          styles.content,
        )}
      >
        {title}
      </Heading>

      {lead ? (
        <p
          className={cn(
            "font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg",
            styles.content,
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}