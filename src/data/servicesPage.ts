import type { Metadata } from "next";
import type { PageCtaContent } from "@/components/sections/PageCta";
import type { HeroContent } from "@/data/hero";
import { processSection, processSteps } from "@/data/process";
import type { ProcessStep } from "@/data/process";
import { site } from "@/data/site";
import type { IntroContent } from "@/data/types";

export interface ServiceDetail {
  slug: string;
  points: string[];
}

interface ServicesPage {
  metadata: Metadata;
  hero: HeroContent;
  intro: IntroContent;
  details: ServiceDetail[];
  process: { label: string; intro: IntroContent; steps: ProcessStep[] };
  cta: PageCtaContent;
}

export const servicesPage: ServicesPage = {
  metadata: {
    title: { absolute: "Web, Mobile & AI Development Services | Aazib Ali" },
    description:
      "Hire Aazib Ali for web development, mobile apps, and AI & LLM solutions. Based in Islamabad, Pakistan and working with clients worldwide. Start a project.",
  },
  hero: {
    eyebrow: "My Services",
    title: "Web, Mobile & AI Services Built Around Your Goals",
    lead: "I build fast websites, custom mobile apps, and practical AI solutions for founders, small businesses, and agencies worldwide. Pick a service below or tell me what you need.",
    primaryCta: { label: "Let’s Work Together", href: "/contact" },
    secondaryCta: { label: "Explore My Work", href: "/portfolio" },
  },
  intro: {
    eyebrow: "What I Offer",
    title: "Three Services, One Developer",
    lead: "I take each project from first sketch to launch, so you deal with one developer from start to finish.",
  },
  details: [
    {
      slug: "web-development",
      points: [
        "Custom website and web application development",
        "Responsive UI implementation",
        "Backend development and REST API integration",
        "Database design and management",
        "Authentication and user management",
        "SaaS platforms and custom dashboards",
      ],
    },
    {
      slug: "mobile-app-development",
      points: [
        "Cross-platform mobile app development",
        "Custom mobile app interfaces",
        "API and backend integration",
        "Authentication and database connectivity",
        "Feature development and app optimization",
      ],
    },
    {
      slug: "ai-llm-solutions",
      points: [
        "AI-powered application development",
        "OpenAI API integration",
        "AI chatbot development",
        "Intelligent automation",
        "AI-powered search and content workflows",
        "AI features for existing applications",
      ],
    },
  ],
  process: {
    label: "How I Work",
    intro: processSection.intro,
    steps: processSteps,
  },
  cta: {
    variant: "contact",
    label: "Start a project",
    eyebrow: "Ready When You Are",
    title: "Let’s Plan Your Next Project",
    text: "Tell me what you need and I will reply with clear next steps.",
    primaryCta: { label: "Start a Project", href: "/contact" },
    secondaryCta: { label: "Email Me", href: `mailto:${site.email}` },
  },
};