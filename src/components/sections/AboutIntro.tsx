import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import { SocialLinkIcon } from "@/components/ui/SocialLinkIcon";
import type { AboutIntroContent } from "@/data/content";

export function AboutIntro({
  eyebrow,
  title,
  bio,
  facts,
  image,
  resumeCta,
  socials,
}: AboutIntroContent) {
  return (
    <Section label="About Aazib Ali">
      <div className="grid gap-6 md:gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1025px) 40vw, 100vw"
            className="h-auto w-full rounded-card border border-border shadow-card"
          />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <SectionIntro
            eyebrow={eyebrow}
            title={title}
            alignment="start"
            className="mb-0 md:mb-0 lg:mb-0"
          />

          <div className="flex flex-col gap-4">
            {bio.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="grid gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="font-tag text-xs font-normal leading-[1.6] text-slate-600">
                  {fact.label}
                </dt>
                <dd className="font-tag text-base font-normal leading-[1.6] text-ink-900">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <Button
              fullWidthOnMobile
              variant="accent"
              href={resumeCta.href}
              download
            >
              {resumeCta.label}
            </Button>
            <ul className="flex items-center gap-3">
              {socials.map((social) => (
                <li key={social.network}>
                  <SocialLinkIcon
                    network={social.network}
                    label={social.label}
                    href={social.href}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}