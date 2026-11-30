import type { Metadata } from "next";
import type { ContactFormContent } from "@/data/contact";
import { contactPage } from "@/data/contact";
import type { HeroContent } from "@/data/hero";
import { site } from "@/data/site";
import type { IntroContent } from "@/data/types";

interface SchedulePage {
  metadata: Metadata;
  hero: HeroContent;
  formSection: { intro: IntroContent; form: ContactFormContent };
}

export const schedulePage: SchedulePage = {
  metadata: {
    title: { absolute: "Schedule a Consultation | Aazib Ali, Full-Stack Developer" },
    description:
      "Schedule a consultation with Aazib Ali, a Full-Stack, Mobile & AI Developer in Islamabad. Share your project details and get a reply by email.",
  },
  hero: {
    eyebrow: "Schedule Consultation",
    title: "Let’s Discuss Your Project",
    lead: "Tell me about your project in the form below. I will review your details and reply by email to arrange a time to talk.",
    primaryCta: { label: "Request a Consultation", href: "#contact-form" },
    secondaryCta: { label: "Email Me", href: `mailto:${site.email}` },
  },
  formSection: {
    intro: {
      eyebrow: "Consultation Request",
      title: "Request Your Consultation",
      lead: "Include your goals, timeline, and any features you have in mind. The more I know, the more useful our first conversation will be.",
    },
    form: {
      ...contactPage.formSection.form,
      submitLabel: "Request Consultation",
      success: {
        title: "Thanks, Your Request Is In.",
        text: "I will review your details and reply by email to arrange a time to talk.",
      },
    },
  },
};