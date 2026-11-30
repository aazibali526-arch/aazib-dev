import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { cardSurface } from "@/components/ui/cardStyles";
import { CopyButton } from "@/components/ui/CopyButton";
import { IconNode } from "@/components/ui/IconNode";
import type { ContactInfoContent } from "@/data/contact";
import { cn } from "@/lib/utils";

const valueClass =
  "font-tag text-base font-normal leading-[1.6] text-ink-900 break-words";

export function ContactInfo({ intro, items }: ContactInfoContent) {
  return (
    <Section label="Contact details">
      <SectionIntro {...intro} alignment="start" />
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {items.map((item) => (
          <li key={item.id} className="flex">
            <article className={cn(cardSurface, "group w-full")}>
              <IconNode icon={item.icon} variant="strength" hoverOnParent />

              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl lg:text-2xl">
                  {item.title}
                </h3>
                {item.href ? (
                  <a
                    href={item.href}
                    className={cn(
                      valueClass,
                      "w-fit transition-colors duration-300 ease-smooth hover:text-blue-600",
                    )}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className={valueClass}>{item.value}</p>
                )}
              </div>

              {item.note ? (
                <p className="font-body text-[13px] leading-[1.6] text-slate-600 md:text-sm lg:text-base">
                  {item.note}
                </p>
              ) : null}

              {item.action || item.copy ? (
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1">
                  {item.action ? (
                    <Button variant="link" href={item.action.href}>
                      {item.action.label}
                    </Button>
                  ) : null}
                  {item.copy ? (
                    <CopyButton
                      value={item.copy.value}
                      label={item.copy.label}
                    />
                  ) : null}
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}