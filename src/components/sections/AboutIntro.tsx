import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Button } from "@/components/ui/Button";
import type { AboutIntroContent } from "@/data/content";

export function AboutIntro({
  eyebrow,
  title,
  bio,
  image,
  resumeCta,
  socials,
}: AboutIntroContent) {
  return (
    <Section label="About Aazib Ali">
      <div className="grid gap-6 md:gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="order-first lg:order-last lg:col-span-5">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1025px) 40vw, 100vw"
            className="h-auto w-full rounded-card border border-border shadow-card"
          />
        </div>

        <div className="lg:col-span-7">
          <SectionIntro
            eyebrow={eyebrow}
            title={title}
            alignment="start"
            className="mb-4 md:mb-4 lg:mb-4"
          />
          <p className="font-body text-sm leading-[1.6] text-slate-600 md:text-base lg:text-lg">
            {bio}
          </p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:gap-6 lg:mt-8">
            <Button
              fullWidthOnMobile
              variant="accent"
              href={resumeCta.href}
              download
            >
              {resumeCta.label}
            </Button>
            <ul className="flex items-center gap-6">
              {socials.map((social) => (
                <li key={social.label}>
                  <Button variant="link" href={social.href}>
                    {social.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}