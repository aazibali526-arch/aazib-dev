import { ContactForm } from "@/components/sections/ContactForm";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import type { ContactFormContent } from "@/data/contact";
import type { IntroContent } from "@/data/types";

interface ContactFormSectionProps {
  intro: IntroContent;
  form: ContactFormContent;
}

export function ContactFormSection({ intro, form }: ContactFormSectionProps) {
  return (
    <Section id="contact-form" label="Contact form" background="alt">
      <div className="grid gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">
        <SectionIntro
          {...intro}
          alignment="start"
          className="mb-0 md:mb-0 lg:col-span-5 lg:mb-0"
        />
        <div className="lg:col-span-7">
          <ContactForm content={form} />
        </div>
      </div>
    </Section>
  );
}