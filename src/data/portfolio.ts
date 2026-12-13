import type { Metadata } from "next";
import type { PageCtaContent } from "@/components/sections/PageCta";
import type { HeroContent } from "@/data/hero";
import type { ProjectGroupId } from "@/data/projects";
import { site } from "@/data/site";
import type { IntroContent } from "@/data/types";
import { buildPageMetadata } from "@/lib/seo";

export interface PortfolioGroup {
  id: ProjectGroupId;
  /** Short name used in case-study hero eyebrows. */
  label: string;
  intro: IntroContent;
}

interface PortfolioPage {
  metadata: Metadata;
  hero: HeroContent;
  groups: PortfolioGroup[];
  cta: PageCtaContent;
}

export const portfolioPage: PortfolioPage = {
  metadata: buildPageMetadata({
    title: { absolute: "Web, Mobile & AI Projects Portfolio | Aazib Ali" },
    description:
      "Explore web, mobile, AI, and machine learning projects by Aazib Ali, including PakTrails, CrashSense, and Synthesia, with code and architecture.",
    path: "/portfolio",
  }),
  hero: {
    eyebrow: "My Work",
    title: "Projects Across Web, Mobile, AI & Machine Learning",
    lead: "Real products and experiments, each with its source code and the thinking behind it.",
    primaryCta: { label: "Start a Project", href: "/contact" },
    secondaryCta: { label: "View GitHub", href: site.github },
  },
  groups: [
    {
      id: "web-mobile",
      label: "Web & Mobile",
      intro: {
        eyebrow: "Web & Mobile",
        title: "Web & Mobile Applications",
        lead: "Apps and websites built end to end, from the interface to the API.",
      },
    },
    {
      id: "ai-llm",
      label: "AI & LLM",
      intro: {
        eyebrow: "AI & LLM",
        title: "AI & LLM Applications",
        lead: "Intelligent applications that turn models into tools people can use.",
      },
    },
    {
      id: "data-ml",
      label: "Data & ML",
      intro: {
        eyebrow: "Data & ML",
        title: "Data Analysis & Machine Learning",
        lead: "Exploratory analysis and predictive models built on real-world data.",
      },
    },
  ],
  cta: {
    variant: "contact",
    label: "Start a project",
    eyebrow: "Let’s Talk",
    title: "Have a Project in Mind?",
    text: "Tell me what you want to build and I’ll help you scope it, plan it and ship it.",
    primaryCta: { label: "Contact Me", href: "/contact" },
    secondaryCta: { label: "Schedule Consultation", href: "/schedule" },
  },
};

export const caseStudyCopy = {
  eyebrow: "Case Study",
  sourceLabel: "View Source on GitHub",
  liveLabel: "Visit Live Site",
  backLabel: "All Projects",
  overview: { eyebrow: "Overview", title: "What It Does" },
  facts: {
    title: "Project Facts",
    category: "Category",
    techTitle: "Tech Stack",
  },
  approach: { eyebrow: "How It’s Built", title: "Approach & Architecture" },
  results: {
    eyebrow: "Results",
    title: "Results & Limitations",
    outcomes: "Outcomes",
    limitations: "Known Limitations",
  },
  more: { eyebrow: "Keep Exploring", title: "More Projects" },
  cta: {
    variant: "contact",
    label: "Start a project",
    eyebrow: "Let’s Talk",
    title: "Want Something Like This Built?",
    text: "Share your idea and I’ll help you scope it, plan it and ship it.",
    primaryCta: { label: "Contact Me", href: "/contact" },
    secondaryCta: { label: "Schedule Consultation", href: "/schedule" },
  } satisfies PageCtaContent,
};