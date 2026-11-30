import {
  ClipboardList,
  Code,
  Lightbulb,
  Mail,
  MessagesSquare,
  Phone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import type { PageCtaContent } from "@/components/sections/PageCta";
import type { HeroContent } from "@/data/hero";
import type { NavLink } from "@/data/nav";
import type { ProcessStep } from "@/data/process";
import { site } from "@/data/site";
import type { IntroContent } from "@/data/types";
import type { ServiceId } from "@/lib/contactSchema";

export interface ContactInfoItem {
  id: string;
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
  note?: string;
  action?: NavLink;
  copy?: { label: string; value: string };
}

export interface ContactInfoContent {
  intro: IntroContent;
  items: ContactInfoItem[];
}

interface FieldContent {
  label: string;
  placeholder: string;
}

export interface ContactFormContent {
  fields: {
    fullName: FieldContent;
    email: FieldContent;
    company: FieldContent;
    service: FieldContent & { options: { value: ServiceId; label: string }[] };
    budget: FieldContent;
    details: FieldContent;
  };
  submitLabel: string;
  submittingLabel: string;
  note: string;
  success: { title: string; text: string };
  error: string;
}

export interface MapContent {
  intro: IntroContent;
  src: string;
  title: string;
}

interface ContactPage {
  metadata: Metadata;
  hero: HeroContent;
  info: ContactInfoContent;
  formSection: { intro: IntroContent; form: ContactFormContent };
  map: MapContent;
  process: { label: string; intro: IntroContent; steps: ProcessStep[] };
  cta: PageCtaContent;
}

const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;
const emailHref = `mailto:${site.email}`;
const mapQuery = encodeURIComponent("F-11 Markaz, Islamabad, Pakistan");

export const contactPage: ContactPage = {
  metadata: {
    title: { absolute: "Contact Aazib Ali | Full-Stack, Mobile & AI Developer" },
    description:
      "Contact Aazib Ali for full-stack web development, mobile apps, and AI solutions. Based in Islamabad, Pakistan. Send your project details today.",
  },
  hero: {
    eyebrow: "Let’s Connect",
    title: "Have a Project in Mind? Let’s Talk.",
    lead: "Looking to build a website, develop a mobile application, or bring AI into your business? Tell me what you’re working on. I’d love to hear about your ideas and explore how I can help.",
    primaryCta: { label: "Start a Conversation", href: "#contact-form" },
    secondaryCta: { label: "Explore My Work", href: "/portfolio" },
  },
  info: {
    intro: {
      title: "Get in Touch",
      lead: "Have a question, project idea, or collaboration opportunity? Reach out through any of the channels below. I’m always open to discussing interesting ideas and potential projects.",
    },
    items: [
      {
        id: "email",
        icon: Mail,
        title: "Email Address",
        value: site.email,
        href: emailHref,
        note: "For project inquiries and collaborations.",
        action: { label: "Email Me →", href: emailHref },
        copy: { label: "Copy Email", value: site.email },
      },
      {
        id: "phone",
        icon: Phone,
        title: "Phone Number",
        value: site.phone,
        href: phoneHref,
        note: "For direct project discussions.",
        action: { label: "Call Me →", href: phoneHref },
        copy: { label: "Copy Number", value: site.phone },
      },
    ],
  },
  formSection: {
    intro: {
      eyebrow: "Have a Project in Mind?",
      title: "Tell Me About Your Project",
      lead: "Every great project starts with a conversation. Share a few details about what you’re planning, and I’ll get back to you to discuss the next steps.",
    },
    form: {
      fields: {
        fullName: { label: "Full Name", placeholder: "Jane Smith" },
        email: { label: "Email Address", placeholder: "name@company.com" },
        company: {
          label: "Company / Organization (Optional)",
          placeholder: "Company name",
        },
        service: {
          label: "What Service Do You Need?",
          placeholder: "Select a service",
          options: [
            { value: "web", label: "Full-Stack Web Development" },
            { value: "mobile", label: "Mobile App Development" },
            { value: "ai", label: "AI Development & Integration" },
            { value: "custom", label: "Custom Software Development" },
            { value: "other", label: "Other / Let’s Discuss" },
          ],
        },
        budget: {
          label: "Estimated Project Budget (Optional)",
          placeholder: "Share a rough range",
        },
        details: {
          label: "Project Details",
          placeholder:
            "Tell me about your goals, timeline, and any features you have in mind.",
        },
      },
      submitLabel: "Send Project Inquiry",
      submittingLabel: "Sending…",
      note: "Your information will only be used to respond to your inquiry.",
      success: {
        title: "Thanks, Your Inquiry Is In.",
        text: "I will review your details and reply by email to discuss the next steps.",
      },
      error:
        "Your message was not sent. Please try again, or email me directly.",
    },
  },
  map: {
    intro: {
      eyebrow: "My Location",
      title: "Based in Islamabad, Pakistan",
      lead: "Located in F-11 Markaz, Islamabad. Whether you’re nearby or connecting from another part of the world, I’m available to discuss your next project remotely or in person by arrangement.",
    },
    src: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
    title: "Map showing F-11 Markaz, Islamabad",
  },
  process: {
    label: "What happens next",
    intro: {
      eyebrow: "Simple Process",
      title: "From First Message to First Milestone",
      lead: "Getting started doesn’t have to be complicated. Here’s what happens after you reach out.",
    },
    steps: [
      {
        title: "Share Your Idea",
        text: "Tell me about your project, goals, requirements, and the challenges you’re trying to solve.",
        icon: Lightbulb,
      },
      {
        title: "Discuss the Approach",
        text: "We’ll discuss possible solutions, technical requirements, project scope, and the best way forward.",
        icon: MessagesSquare,
      },
      {
        title: "Plan the Project",
        text: "Once we align on the requirements, we’ll establish the development approach, milestones, and timeline.",
        icon: ClipboardList,
      },
      {
        title: "Start Building",
        text: "With everything agreed upon, development begins with a clear direction and defined objectives.",
        icon: Code,
      },
    ],
  },
  cta: {
    variant: "contact",
    label: "Start a conversation",
    eyebrow: "Let’s Build Something",
    title: "Your Next Big Idea Deserves a Great Start.",
    text: "Whether it’s a web application, mobile product, or AI-powered solution, let’s turn your vision into a working product. The first step is simply getting in touch.",
    primaryCta: { label: "Let’s Work Together", href: "#contact-form" },
    secondaryCta: { label: "Email Me", href: emailHref },
  },
};