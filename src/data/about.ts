import {
  BookOpen,
  Code,
  Compass,
  GraduationCap,
  Puzzle,
  Server,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import type { PageCtaContent } from "@/components/sections/PageCta";
import type { CardImage } from "@/components/ui/Card";
import type { HeroContent } from "@/data/hero";
import type { NavLink } from "@/data/nav";
import type { ProcessStep } from "@/data/process";
import type { IntroContent } from "@/data/types";

export interface AboutIntroContent {
  eyebrow: string;
  title: string;
  bio: string;
  image: CardImage;
  resumeCta: NavLink;
  socials: NavLink[];
}

export interface AboutPrinciple {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AboutPage {
  metadata: Metadata;
  hero: HeroContent;
  intro: AboutIntroContent;
  skills: { intro: IntroContent };
  journey: {
    label: string;
    intro: IntroContent;
    steps: ProcessStep[];
    cta: NavLink & { download?: boolean };
  };
  principles: {
    label: string;
    intro: IntroContent;
    items: AboutPrinciple[];
    cta: NavLink;
  };
  cta: PageCtaContent;
}

export const aboutPage: AboutPage = {
  metadata: {
    title: { absolute: "About Aazib Ali | Full-Stack & AI Developer" },
    description:
      "Meet Aazib Ali, a Full-Stack and AI Developer in Islamabad with a Computer Science background. Explore my skills, journey, and development approach.",
  },
  hero: {
    eyebrow: "About My Work",
    title: "Driven by Technology, Focused on Solutions",
    lead: "A look at the skills, mindset, and approach behind building modern web applications and meaningful digital experiences.",
    primaryCta: { label: "Explore My Expertise", href: "#expertise" },
    secondaryCta: { label: "View My Projects", href: "/portfolio" },
  },
  intro: {
    eyebrow: "A Little Introduction",
    title: "Turning Curiosity Into Code",
    bio: "I’m Aazib Ali, a Full-Stack Developer with a Computer Science background and a strong interest in building web applications. I enjoy exploring new technologies, tackling technical challenges, and creating solutions that are practical, efficient, and built with purpose.",
    image: {
      src: "/images/about/aazib-ali-banner.jpeg",
      alt: "Aazib Ali, a full-stack and AI developer, seated at his desk with a laptop",
      width: 1195,
      height: 896,
    },
    resumeCta: { label: "Download Resume", href: "/resume.pdf" }, // VERIFY: add public/resume.pdf
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" }, // VERIFY: your profile URL
      { label: "LinkedIn", href: "https://www.linkedin.com/" }, // VERIFY: your profile URL
    ],
  },
  skills: {
    intro: {
      eyebrow: "What I Work With",
      title: "The Tools Behind My Work",
      lead: "I work with modern technologies and development tools to build responsive interfaces, powerful web applications, and reliable digital solutions.",
    },
  },
  journey: {
    label: "Professional Journey",
    intro: {
      eyebrow: "Professional Journey",
      title: "A Journey Driven by Technology and Continuous Growth",
      lead: "Every professional journey starts somewhere. Mine is shaped by curiosity, continuous learning, and hands-on experience in software development and IT infrastructure.",
    },
    steps: [
      {
        title: "The Beginning (2022 – 2024)",
        text: "Earned my Bachelor’s degree in Computer Science from the University of Haripur, building a foundation in programming, software development, and problem-solving.",
        icon: GraduationCap,
      },
      {
        title: "Software Development (June 2024 – Present)",
        text: "Started working as a Freelance Full-Stack & AI Developer, building web and mobile applications, REST APIs, backend systems, and AI-powered solutions.",
        icon: Code,
      },
      {
        title: "Systems Engineering (August 2026 – Present)",
        text: "Joined Ace Micro as a System Engineer, working with Linux administration, server deployment, infrastructure automation, and system security.",
        icon: Server,
      },
      {
        title: "Looking Ahead",
        text: "Continuously exploring software engineering, system administration, and artificial intelligence while expanding my technical expertise through practical work.",
        icon: Compass,
      },
    ],
    cta: { label: "Download My Resume", href: "/resume.pdf", download: true },
  },
  principles: {
    label: "How I Work",
    intro: {
      eyebrow: "How I Work",
      title: "Thoughtful Development, Practical Solutions",
      lead: "Good development is about more than writing code. It’s about understanding the problem, choosing the right tools, and building solutions that are efficient, maintainable, and easy to use.",
    },
    items: [
      {
        icon: Puzzle,
        title: "Problem-Solving",
        description: "Understanding challenges before writing code.",
      },
      {
        icon: Code,
        title: "Clean Code",
        description: "Building structured and maintainable applications.",
      },
      {
        icon: BookOpen,
        title: "Continuous Learning",
        description: "Staying curious and improving with every project.",
      },
      {
        icon: Users,
        title: "User Experience",
        description: "Keeping usability and functionality at the center.",
      },
    ],
    cta: { label: "Explore My Work", href: "/portfolio" },
  },
  cta: {
    variant: "about",
    label: "What Drives Me",
    eyebrow: "My Perspective",
    title: "Always Curious, Always Building",
    text: "I believe meaningful work comes from curiosity, consistency, and a willingness to keep learning. Whether exploring a new technology or solving a technical challenge, I enjoy the process of turning knowledge into something useful.",
    primaryCta: { label: "Explore My Projects", href: "/portfolio" },
  },
};