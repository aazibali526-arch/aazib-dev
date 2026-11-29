import { Activity, BookOpen, Cpu, Heart, Mountain } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IntroContent } from "@/data/types";

export type ProjectSize = "large" | "medium" | "small";
export type ProjectSpan = 4 | 6 | 8 | 12;

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectDetail {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  priority: number;
  size: ProjectSize;
  span: ProjectSpan;
  featured: boolean;
  badge?: string;
  visualPosition?: "left" | "right";
  highlights: string[];
  note?: string;
  details: ProjectDetail[];
  tags: string[];
  tech: string[];
  link?: string;
  image?: ProjectImage;
  icon?: LucideIcon;
}

export interface WorkCta {
  text: string;
  label: string;
  href: string;
}

export interface WorkSection {
  intro: IntroContent;
  cta: WorkCta;
}

export const workSection: WorkSection = {
  intro: {
    eyebrow: "Selected Work",
    title: "Featured Projects",
    lead: "AI, machine learning and full-stack products built with practical engineering.",
  },
  cta: {
    text: "Have an idea?",
    label: "Let’s Build Something",
    href: "/contact",
  },
};

// OWNER: link "#" is a placeholder until project detail pages exist.
// OWNER: add real screenshots with `image: { src: "/images/projects/<name>.png", alt: "..." }`.
// OWNER: Suraket and Mayfair Living need confirmed tech stack, your contribution, and (Mayfair) a link.
export const projects: Project[] = [
  {
    id: "paktrails",
    title: "PakTrails",
    tagline: "Explore Pakistan’s Trails. Plan Better. Hike Smarter.",
    description:
      "A hiking companion app for discovering Pakistani trails, tracking hikes live with GPS, planning multi-day trips and connecting with fellow hikers, with AI-driven recommendations.",
    category: "Full-Stack Mobile Application, Final Year Project",
    priority: 1,
    size: "large",
    span: 12,
    featured: true,
    badge: "Featured Project",
    visualPosition: "left",
    highlights: [
      "Curated trails across Gilgit-Baltistan, Azad Kashmir, Khyber Pakhtunkhwa and Islamabad",
      "Live GPS hike recording with pause and resume, speed, pace, calories and elevation profile",
      "AI hiking assistant and personalized recommendations powered by Groq and LLaMA",
      "Interactive maps (Standard, Satellite, Terrain, Hybrid), weather, multi-day trip planner, community feed and achievements",
    ],
    details: [{ label: "Platform", value: "Android / Mobile" }],
    tags: [],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "FastAPI",
      "MongoDB",
      "Groq",
      "LLaMA",
      "Google Maps",
      "Clerk",
    ],
    link: "#",
    image: {
      src: "/images/projects/paktrails.png",
      alt: "PakTrails app screens showing the trail map and live hike tracking",
    },
    icon: Mountain,
  },
  {
    id: "crashsense",
    title: "CrashSense",
    tagline: "Predicting Road Accident Severity Through Machine Learning.",
    description:
      "An XGBoost-powered app that predicts accident severity (Slight, Serious or Fatal) from driver, vehicle, road, weather and collision details, with class-wise probability scores.",
    category: "Machine Learning Application (Full-Stack ML)",
    priority: 2,
    size: "large",
    span: 8,
    featured: false,
    badge: "Machine Learning",
    visualPosition: "right",
    highlights: [
      "Severity prediction with a probability breakdown for every class",
      "Class balancing with SMOTETomek and tuning with RandomizedSearchCV",
      "FastAPI REST API (prediction, feature options, health check) with a Streamlit UI",
      "Modular architecture across ML, backend and frontend",
    ],
    note: "Recall on Fatal and Serious cases is limited by severe class imbalance.",
    details: [],
    tags: [],
    tech: ["XGBoost", "Scikit-learn", "FastAPI", "Streamlit", "Pandas", "Pydantic"],
    link: "#",
    image: {
      src: "/images/projects/crashsense.png",
      alt: "CrashSense app showing predicted accident severity with class probabilities",
    },
    icon: Activity,
  },
  {
    id: "synthesia",
    title: "Synthesia",
    tagline: "Turning Complex AI Research Papers into Clear, Actionable Insights.",
    description:
      "An AI research paper summarizer that creates structured summaries tailored to different technical backgrounds, powered by Groq’s fast inference.",
    category: "AI / LLM Application, Personal Project",
    priority: 3,
    size: "medium",
    span: 4,
    featured: false,
    highlights: [
      "Curated papers plus custom paper lookup",
      "Multiple explanation styles with customizable length, Markdown export and session history",
    ],
    details: [],
    tags: [],
    tech: ["Streamlit", "LangChain", "LCEL", "Groq", "LLaMA", "Mixtral", "Python"],
    link: "#",
    image: {
      src: "/images/projects/synthesia.png",
      alt: "Synthesia app showing a structured summary of an AI research paper",
    },
    icon: BookOpen,
  },
  {
    id: "suraket",
    title: "Suraket",
    tagline: "Building AI-Powered Products and Scalable Digital Solutions.",
    description:
      "Corporate website for an AI development studio based in Austin, Texas, presenting AI services, software development, engagement models and industry case studies.",
    category: "Corporate Website, AI Development Studio",
    priority: 4,
    size: "small",
    span: 6,
    featured: false,
    visualPosition: "left",
    highlights: [],
    details: [],
    tags: ["Corporate Website", "AI & Software Development"],
    tech: [], // OWNER: confirm tech stack
    link: "https://suraket.com/",
    image: {
      src: "/images/projects/suraket.png",
      alt: "Suraket website homepage for an AI development studio",
    },
    icon: Cpu,
  },
  {
    id: "mayfair-living",
    title: "Mayfair Living",
    tagline: "Compassionate Senior Living, Designed Around You.",
    description:
      "A retirement living platform showcasing senior care communities across Ontario and Newfoundland, helping families explore care options and book personal tours.",
    category: "Retirement Living Website",
    priority: 5,
    size: "small",
    span: 6,
    featured: false,
    visualPosition: "right",
    highlights: [],
    details: [],
    tags: ["Healthcare / Senior Living", "Website"],
    tech: [], // OWNER: confirm tech stack
    link: undefined, // OWNER: add link
    image: {
      src: "/images/projects/mayfair-living.png",
      alt: "Mayfair Living website showing retirement community options",
    },
    icon: Heart,
  },
];