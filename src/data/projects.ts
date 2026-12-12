import {
  Activity,
  BookOpen,
  ChartColumn,
  Cpu,
  Heart,
  Mountain,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IntroContent } from "@/data/types";

export type ProjectSize = "large" | "medium" | "small";
export type ProjectSpan = 4 | 6 | 8 | 12;
export type ProjectGroupId = "web-mobile" | "ai-llm" | "data-ml";

export interface ProjectImage {
  desktop: { src: string };
  tablet: { src: string };
  mobile: { src: string };
  alt: string;
}

export interface ProjectDetail {
  label: string;
  value: string;
}

export interface ApproachStep {
  title: string;
  text: string;
}

/** Content for /portfolio/[slug]. A project gets a case-study page only when this exists. */
export interface CaseStudy {
  summary: string;
  approach: ApproachStep[];
  outcomes: string[];
  limitations: string[];
}

export interface Project {
  /** Also used as the URL slug: /portfolio/<id>. */
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  priority: number;
  size: ProjectSize;
  span: ProjectSpan;
  featured: boolean;
  group: ProjectGroupId;
  showOnHome: boolean;
  badge?: string;
  visualPosition?: "left" | "right";
  highlights: string[];
  note?: string;
  details: ProjectDetail[];
  tags: string[];
  tech: string[];
  /** Where the card title links: a case-study route, a live site, or a repository. */
  link?: string;
  repo?: string;
  live?: string;
  image?: ProjectImage;
  icon?: LucideIcon;
  caseStudy?: CaseStudy;
}

export interface WorkCta {
  text: string;
  label: string;
  href: string;
}

export interface WorkSection {
  intro: IntroContent;
  cta: WorkCta;
  allCta: { label: string; href: string };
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
  allCta: {
    label: "View All Projects",
    href: "/portfolio",
  },
};

const crashsenseLimitation =
  "Recall on Fatal and Serious cases is limited by severe class imbalance.";

// OWNER: Suraket and Mayfair Living need a confirmed tech stack, your contribution, and (Mayfair) a link.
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
    group: "web-mobile",
    showOnHome: true,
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
    link: "/portfolio/paktrails",
    repo: "https://github.com/aazibali526-arch/Paktrails",
    image: {
      desktop: { src: "/images/projects/paktrails.jpeg" },
      tablet: { src: "/images/projects/paktrails-tab.jpeg" },
      mobile: { src: "/images/projects/paktrails-mob.jpeg" },
      alt: "PakTrails app screens showing the trail map and live hike tracking",
    },
    icon: Mountain,
    caseStudy: {
      summary:
        "PakTrails case study: a React Native hiking app for Pakistani trails with live GPS tracking, trip planning and AI recommendations built on Groq and LLaMA.",
      approach: [
        {
          title: "Mobile app",
          text: "Built with React Native and Expo in TypeScript, with Clerk handling authentication.",
        },
        {
          title: "API and data",
          text: "A FastAPI backend with MongoDB for data storage.",
        },
        {
          title: "AI layer",
          text: "Groq-hosted LLaMA powers the hiking assistant and the personalized trail recommendations.",
        },
        {
          title: "Maps and tracking",
          text: "Google Maps provides Standard, Satellite, Terrain and Hybrid views alongside live GPS hike recording.",
        },
      ],
      outcomes: [],
      limitations: [],
    },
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
    group: "data-ml",
    showOnHome: true,
    badge: "Machine Learning",
    visualPosition: "right",
    highlights: [
      "Severity prediction with a probability breakdown for every class",
      "Class balancing with SMOTETomek and tuning with RandomizedSearchCV",
      "FastAPI REST API (prediction, feature options, health check) with a Streamlit UI",
      "Modular architecture across ML, backend and frontend",
    ],
    note: crashsenseLimitation,
    details: [],
    tags: [],
    tech: ["XGBoost", "Scikit-learn", "FastAPI", "Streamlit", "Pandas", "Pydantic"],
    link: "/portfolio/crashsense",
    repo: "https://github.com/aazibali526-arch/CrashSense",
    image: {
      desktop: { src: "/images/projects/crashsense.jpeg" },
      tablet: { src: "/images/projects/crashsense-tab.jpeg" },
      mobile: { src: "/images/projects/crashsense-mob.jpeg" },
      alt: "CrashSense app showing predicted accident severity with class probabilities",
    },
    icon: Activity,
    caseStudy: {
      summary:
        "CrashSense case study: exploratory analysis and an XGBoost classifier that predicts road accident severity, served through a FastAPI API and a Streamlit app.",
      approach: [
        {
          title: "Data and modelling",
          text: "Exploratory analysis of Pakistan road accident data, followed by an XGBoost classifier for accident severity.",
        },
        {
          title: "Handling imbalance",
          text: "Class balancing with SMOTETomek and hyperparameter tuning with RandomizedSearchCV.",
        },
        {
          title: "API and interface",
          text: "A FastAPI REST API with prediction, feature options and health-check endpoints, validated with Pydantic and paired with a Streamlit UI.",
        },
      ],
      outcomes: [],
      limitations: [crashsenseLimitation],
    },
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
    group: "ai-llm",
    showOnHome: true,
    highlights: [
      "Curated papers plus custom paper lookup",
      "Multiple explanation styles with customizable length, Markdown export and session history",
    ],
    details: [],
    tags: [],
    tech: ["Streamlit", "LangChain", "LCEL", "Groq", "LLaMA", "Mixtral", "Python"],
    link: "/portfolio/synthesia",
    repo: "https://github.com/aazibali526-arch/Synthesia",
    image: {
      desktop: { src: "/images/projects/synthesia.jpeg" },
      tablet: { src: "/images/projects/synthesia-tab.jpeg" },
      mobile: { src: "/images/projects/synthesia-mob.jpeg" },
      alt: "Synthesia app showing a structured summary of an AI research paper",
    },
    icon: BookOpen,
    caseStudy: {
      summary:
        "Synthesia case study: an AI research paper summarizer built with LangChain and Groq that tailors structured summaries to the reader’s technical background.",
      approach: [
        {
          title: "Summarization chains",
          text: "LangChain chains written with LCEL produce structured summaries tailored to different technical backgrounds.",
        },
        {
          title: "Fast inference",
          text: "Groq-hosted LLaMA and Mixtral models generate the summaries.",
        },
        {
          title: "Interface",
          text: "A Streamlit app with curated papers, custom paper lookup, adjustable length, Markdown export and session history.",
        },
      ],
      outcomes: [],
      limitations: [],
    },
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
    group: "web-mobile",
    showOnHome: true,
    visualPosition: "left",
    highlights: [],
    details: [],
    tags: ["Corporate Website", "AI & Software Development"],
    tech: [], // OWNER: confirm tech stack
    link: "https://suraket.com/",
    live: "https://suraket.com/",
    image: {
      desktop: { src: "/images/projects/suraket.jpeg" },
      tablet: { src: "/images/projects/suraket-tab.jpeg" },
      mobile: { src: "/images/projects/suraket-mob.jpeg" },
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
    group: "web-mobile",
    showOnHome: true,
    visualPosition: "right",
    highlights: [],
    details: [],
    tags: ["Healthcare / Senior Living", "Website"],
    tech: [], // OWNER: confirm tech stack
    link: undefined, // OWNER: add link
    image: {
      desktop: { src: "/images/projects/mayfair-living.jpeg" },
      tablet: { src: "/images/projects/mayfair-living-tab.png" },
      mobile: { src: "/images/projects/mayfair-living-mob.jpeg" },
      alt: "Mayfair Living website showing retirement community options",
    },
    icon: Heart,
  },
  {
    id: "smartrec",
    title: "SMARTREC",
    tagline: "Intelligent Product Recommendation System.",
    description: "An intelligent product recommendation system built in Python.",
    category: "Recommendation System",
    priority: 6,
    size: "small",
    span: 6,
    featured: false,
    group: "ai-llm",
    showOnHome: false,
    highlights: [],
    details: [],
    tags: ["Recommendation System"],
    tech: ["Python"], // OWNER: add algorithms, dataset and libraries used
    link: "https://github.com/aazibali526-arch/SMARTREC",
    repo: "https://github.com/aazibali526-arch/SMARTREC",
    image: {
      desktop: { src: "/images/projects/smartrec.jpeg" },
      tablet: { src: "/images/projects/smartrec-tab.jpeg" },
      mobile: { src: "/images/projects/smartrec-mob.jpeg" },
      alt: "Dark teal shelves of glass product cubes, with a glowing user-profile orb lighting up three matching products",
    },
    icon: Sparkles,
  },
  {
    id: "credit-risk-utilization-analysis",
    title: "Credit Risk Utilization Analysis",
    tagline: "Spotting Early Warning Signals of Financial Stress.",
    description:
      "Analyzes customer credit behavior to identify early warning signals of financial stress using credit utilization patterns.",
    category: "Data Analysis",
    priority: 7,
    size: "small",
    span: 6,
    featured: false,
    group: "data-ml",
    showOnHome: false,
    highlights: [],
    details: [],
    tags: ["Data Analysis"],
    tech: ["Python", "Jupyter Notebook"], // OWNER: add libraries and key findings
    link: "https://github.com/aazibali526-arch/Credit-Risk-Utilization-Analysis",
    repo: "https://github.com/aazibali526-arch/Credit-Risk-Utilization-Analysis",
    image: {
      desktop: {
        src: "/images/projects/credit-risk-utilization-analysiscredit-risk-utilization-analysis.jpeg",
      },
      tablet: { src: "/images/projects/credit-risk-utilization-analysis-tab.jpeg" },
      mobile: { src: "/images/projects/credit-risk-utilization-analysis-mob.jpeg" },
      alt: "Bright slate-white scene with a navy line chart crossing a dashed threshold, an amber early-warning marker, utilization bars and a gauge",
    },
    icon: ChartColumn,
  },
];