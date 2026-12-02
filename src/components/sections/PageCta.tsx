import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { NavLink } from "@/data/content";
import { cn } from "@/lib/utils";

export interface PageCtaContent {
  variant: "faq" | "contact" | "about";
  label: string;
  eyebrow?: string;
  title: string;
  text: string;
  primaryCta: NavLink;
  secondaryCta?: NavLink;
  note?: string;
}

export function PageCta({
  variant,
  label,
  eyebrow,
  title,
  text,
  primaryCta,
  secondaryCta,
  note,
}: PageCtaContent) {
  return (
    <section
      aria-label={label}
      className={cn(
        variant === "faq"
          ? "faq-cta"
          : variant === "about"
            ? "about-cta"
            : "hero",
        "px-5 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20",
      )}
    >
      <div className="mx-auto max-w-300">
        <div
          className={cn(
            "flex flex-col items-start gap-4 rounded-card border border-glass-cta-border bg-linear-110 from-glass-cta-from to-glass-cta-to px-4.5 py-5 md:px-6.5 md:py-7 lg:px-8 lg:py-9",
            "mx-auto w-full",
          )}
        >
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}

          <h2 className="font-display text-[32px] font-semibold leading-[1.2] text-white md:text-4xl lg:text-[40px]">
            {title}
          </h2>

          <p className="font-body text-lg font-normal leading-[1.6] text-on-glass">
            {text}
          </p>

          <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
            <Button fullWidthOnMobile href={primaryCta.href}>
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button fullWidthOnMobile variant="ghost" href={secondaryCta.href}>
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>

          {note ? (
            <p className="font-body text-sm font-normal leading-[1.6] text-on-glass">
              {note}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}