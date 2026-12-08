import {
  Bot,
  BrainCircuit,
  Cpu,
  Database,
  FileText,
  Gauge,
  Globe,
  LayoutDashboard,
  MessageCircleQuestion,
  MessagesSquare,
  Palette,
  Plug,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PageCtaContent } from "@/components/sections/PageCta";
import {
  site,
  techSection,
  type FaqCategory,
  type HeroContent,
  type IntroContent,
  type TechItem,
} from "@/data/content";

export type ServiceMotif = "web" | "mobile" | "ai";

export interface ServiceCapability {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceStackGroup {
  title: string;
  items: TechItem[];
}

export interface ServiceDetailPage {
  slug: string;
  motif: ServiceMotif;
  metadata: { title: string; description: string };
  hero: HeroContent;
  capabilities: {
    intro: IntroContent;
    badge: string;
    /** First item is the highlighted (featured) card. */
    items: ServiceCapability[];
  };
  stack: { intro: IntroContent; groups: ServiceStackGroup[] };
  faq: { intro: IntroContent; category: FaqCategory };
  cta: PageCtaContent;
}

const serviceOnlyTech: TechItem[] = [
  { name: "MySQL", logo: "/images/tech/mysql.svg", hoverMode: "brand" },
  { name: "Vercel", logo: "/images/tech/vercel.svg", whiteLogo: "/images/tech/vercel-white.svg", hoverMode: "white" },
  { name: "Dart", logo: "/images/tech/dart.svg", hoverMode: "brand" },
  { name: "Android", logo: "/images/tech/android.svg", hoverMode: "brand" },
  { name: "GitHub Actions", logo: "/images/tech/githubactions.svg", hoverMode: "brand" },
  { name: "Supabase", logo: "/images/tech/supabase.svg", hoverMode: "brand" },
  { name: "OpenAI", type: "wordmark" },
  { name: "NumPy", logo: "/images/tech/numpy.svg", whiteLogo: "/images/tech/numpy-white.svg", hoverMode: "white" },
  { name: "Redis", logo: "/images/tech/redis.svg", hoverMode: "brand" },
  { name: "Ollama", logo: "/images/tech/ollama.svg", whiteLogo: "/images/tech/ollama-white.svg", hoverMode: "white" },
  { name: "Hugging Face", logo: "/images/tech/huggingface.svg", hoverMode: "brand" },
  { name: "AWS", type: "wordmark" },
];

const allTech = [
  ...techSection.categories.flatMap((category) => category.items),
  ...serviceOnlyTech,
];

function pick(names: string[]): TechItem[] {
  return names.map((name) => {
    const item = allTech.find((tech) => tech.name === name);

    if (!item) {
      throw new Error(`Unknown technology in serviceDetails: ${name}`);
    }

    return item;
  });
}

const emailHref = `mailto:${site.email}`;

const webDevelopment: ServiceDetailPage = {
  slug: "web-development",
  motif: "web",
  metadata: {
    title: "Web Development: Next.js, CMS & Shopify Sites",
    description:
      "Custom web apps, CMS-powered websites, and Shopify stores built with Next.js by Aazib Ali in Islamabad. Fast, search-friendly, and easy to manage.",
  },
  hero: {
    eyebrow: "Web Development",
    title: "Fast Websites and Web Apps Built Around Your Business",
    lead: "I build custom web applications, CMS-powered sites, and Shopify stores that load fast, rank in search, and are easy for you to manage after launch.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "See What’s Included", href: "#capabilities" },
  },
  capabilities: {
    intro: {
      eyebrow: "What I Build",
      title: "Every Part of Your Web Presence, Covered",
      lead: "From a simple business site to a full web application, I handle the build, the integrations, and the launch in one place.",
    },
    badge: "Core Service",
    items: [
      {
        icon: Globe,
        title: "Custom Web Applications",
        description:
          "I build web apps from the ground up with Next.js and React, including interfaces, backend logic, databases, and third-party integrations, all shaped around how your business actually works.",
        tags: ["Next.js", "React", "TypeScript", "Node.js"],
      },
      {
        icon: Palette,
        title: "Business & Portfolio Websites",
        description:
          "Fast, responsive sites that explain what you do clearly and make it easy for visitors to get in touch.",
        tags: ["Responsive", "Search-Friendly"],
      },
      {
        icon: FileText,
        title: "CMS-Powered Websites",
        description:
          "Want to update content yourself? I connect your site to a content management system, so you can edit pages, posts, and media without touching code.",
        tags: ["Editable Content", "Easy Updates"],
      },
      {
        icon: ShoppingCart,
        title: "E-Commerce & Shopify",
        description:
          "I build and customize online stores, including Shopify, so you can list products, take orders, and run your shop day to day.",
        tags: ["Shopify", "Product Pages", "Checkout"],
      },
      {
        icon: LayoutDashboard,
        title: "SaaS Platforms & Dashboards",
        description:
          "Multi-user products with accounts, admin panels, and dashboards that turn your data into something your team can act on.",
        tags: ["Admin Panels", "Dashboards"],
      },
      {
        icon: Server,
        title: "APIs & Backend Systems",
        description:
          "Reliable REST APIs and server-side logic that power your website or connect it with the tools you already use.",
        tags: ["REST APIs", "Node.js", "Integrations"],
      },
      {
        icon: ShieldCheck,
        title: "Authentication & Databases",
        description:
          "Secure sign-in, user management, and well-structured databases, so your data stays organized and your users stay protected.",
        tags: ["Authentication", "PostgreSQL", "MongoDB"],
      },
      {
        icon: Gauge,
        title: "Speed, SEO & Support",
        description:
          "I tune performance and page structure so your site loads quickly and search engines can read it, then stay available for updates and maintenance after launch.",
        tags: ["Performance", "SEO", "Maintenance"],
      },
    ],
  },
  stack: {
    intro: {
      eyebrow: "My Tech Stack",
      title: "Tools I Use to Build for the Web",
      lead: "I choose tools to fit your project, not trends, so your site stays fast and easy to maintain.",
    },
    groups: [
      {
        title: "Frontend",
        items: pick([
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "HTML",
          "CSS",
        ]),
      },
      {
        title: "Backend & Data",
        items: pick([
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "MongoDB",
          "MySQL",
          "Supabase",
        ]),
      },
      {
        title: "Deployment & Tools",
        items: pick(["Git", "GitHub", "Docker", "Vercel", "Nginx", "AWS"]),
      },
    ],
  },
  faq: {
    intro: {
      eyebrow: "Web Development FAQs",
      title: "Questions About Web Projects",
      lead: "Quick answers to what clients usually ask before we start a website or web app.",
    },
    category: {
      id: "web-development",
      title: "Web Development Questions",
      icon: MessageCircleQuestion,
      items: [
        {
          question: "Can you build on Shopify or a CMS?",
          answer:
            "Yes. I build Shopify stores and CMS-powered websites so you can manage products and content yourself. Tell me which platform you prefer, or I can recommend one based on your goals.",
        },
        {
          question: "Will my website rank in search?",
          answer:
            "I build with Next.js, clean page structure, and fast load times so search engines can read your site. Rankings also depend on your content and competition, so I can’t promise a specific position.",
        },
        {
          question: "Do I own the code?",
          answer:
            "Yes. You get clean code that you own and can grow with, so you are never locked in.",
        },
        {
          question: "Do you provide support after launch?",
          answer:
            "Yes. I offer ongoing support and maintenance after launch, so updates and fixes do not fall on you.",
        },
      ],
    },
  },
  cta: {
    variant: "contact",
    label: "Plan your web project",
    eyebrow: "Let’s Build It",
    title: "Let’s Plan Your Web Project",
    text: "Share your goals and I will reply with clear next steps.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "Email Me", href: emailHref },
  },
};

const mobileAppDevelopment: ServiceDetailPage = {
  slug: "mobile-app-development",
  motif: "mobile",
  metadata: {
    title: "Mobile App Development for iOS & Android",
    description:
      "Cross-platform iOS and Android apps built with Flutter or React Native by Aazib Ali, from first screen to store launch. Start your app project today.",
  },
  hero: {
    eyebrow: "Mobile App Development",
    title: "iOS and Android Apps People Keep Using",
    lead: "I build iOS and Android apps with Flutter and React Native, from the first screen to store launch, with reliable backends and a release process you can trust.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "See What’s Included", href: "#capabilities" },
  },
  capabilities: {
    intro: {
      eyebrow: "What I Build",
      title: "Everything Your App Needs, From Screen to Store",
      lead: "I cover the interface, the backend, and the release, so you do not have to coordinate separate people.",
    },
    badge: "Core Service",
    items: [
      {
        icon: Smartphone,
        title: "Cross-Platform Apps",
        description:
          "One codebase that runs on both iOS and Android, built with Flutter or React Native depending on your project, so you launch faster and maintain less.",
        tags: ["Flutter", "React Native", "Expo", "Dart"],
      },
      {
        icon: Palette,
        title: "Custom App Interfaces",
        description:
          "Screens and navigation that feel natural on a phone, with layouts that adapt cleanly across device sizes.",
        tags: ["Mobile UI", "Responsive Layouts"],
      },
      {
        icon: Plug,
        title: "API & Backend Integration",
        description:
          "I connect your app to your existing backend or build a new one, so data flows reliably between the app, your server, and your other tools.",
        tags: ["REST APIs", "Node.js", "Firebase"],
      },
      {
        icon: Database,
        title: "Authentication & Data",
        description:
          "Sign-in, user accounts, and database connectivity set up properly, so people can log in and their data stays in sync.",
        tags: ["Authentication", "Firebase", "Supabase"],
      },
      {
        icon: Rocket,
        title: "Store Launch & Updates",
        description:
          "I prepare the app for release, take it through store launch, and keep improving it with new features and optimization afterward.",
        tags: ["App Release", "Optimization", "Maintenance"],
      },
    ],
  },
  stack: {
    intro: {
      eyebrow: "My Tech Stack",
      title: "Tools I Use to Build Mobile Apps",
      lead: "I pick the framework that suits your app and team, then back it with a solid server and database.",
    },
    groups: [
      {
        title: "Mobile Frameworks",
        items: pick(["Flutter", "Dart", "React Native", "Expo", "Android"]),
      },
      {
        title: "Backend & Data",
        items: pick([
          "Node.js",
          "Firebase",
          "Supabase",
          "PostgreSQL",
          "MongoDB",
        ]),
      },
      {
        title: "Languages & Workflow",
        items: pick([
          "TypeScript",
          "JavaScript",
          "Git",
          "GitHub",
          "GitHub Actions",
        ]),
      },
    ],
  },
  faq: {
    intro: {
      eyebrow: "Mobile App FAQs",
      title: "Questions About App Projects",
      lead: "Quick answers to what clients usually ask before we start a mobile app.",
    },
    category: {
      id: "mobile-app-development",
      title: "Mobile App Questions",
      icon: MessageCircleQuestion,
      items: [
        {
          question: "Do you build for both iOS and Android?",
          answer:
            "Yes. I build cross-platform apps that run on both from one codebase, using Flutter or React Native depending on what suits your project best.",
        },
        {
          question: "Can the app connect to my existing backend?",
          answer:
            "Yes. I can integrate with your existing APIs and services, or build a new backend if you do not have one yet.",
        },
        {
          question: "Will you take the app all the way to the app stores?",
          answer:
            "Yes. I take the app from the first screen through to store launch.",
        },
        {
          question: "Do you update the app after release?",
          answer:
            "Yes. I can keep improving the app with new features, fixes, and optimization after it goes live.",
        },
      ],
    },
  },
  cta: {
    variant: "contact",
    label: "Plan your app project",
    eyebrow: "Let’s Build It",
    title: "Let’s Plan Your App",
    text: "Share your idea and I will reply with clear next steps.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "Email Me", href: emailHref },
  },
};

const aiLlmSolutions: ServiceDetailPage = {
  slug: "ai-llm-solutions",
  motif: "ai",
  metadata: {
    title: "AI & LLM Solutions: Chatbots and Automation",
    description:
      "AI assistants, LLM integrations, and workflow automation added to your products and tools by Aazib Ali. Practical AI that saves your team time.",
  },
  hero: {
    eyebrow: "AI & LLM Solutions",
    title: "Practical AI That Fits How You Already Work",
    lead: "I add AI assistants, LLM integrations, and workflow automation to your products and tools, so your team spends less time on manual work and gets answers it can rely on.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "See What’s Included", href: "#capabilities" },
  },
  capabilities: {
    intro: {
      eyebrow: "What I Build",
      title: "AI Features That Do Real Work",
      lead: "I build AI where it saves time or improves answers, and I connect it to the tools and data you already use.",
    },
    badge: "Core Service",
    items: [
      {
        icon: BrainCircuit,
        title: "AI-Powered Applications",
        description:
          "I build applications with AI at their core, from assistants to smart search tools, using Python, FastAPI, and modern LLM tooling.",
        tags: ["Python", "FastAPI", "LangChain", "OpenAI"],
      },
      {
        icon: Plug,
        title: "LLM & OpenAI Integration",
        description:
          "I connect language models to your product through APIs, with prompts and responses shaped for your use case.",
        tags: ["OpenAI", "LangChain", "LangGraph"],
      },
      {
        icon: Bot,
        title: "AI Chatbots & Assistants",
        description:
          "Chat assistants that answer questions, guide visitors, and support your team inside your website or app.",
        tags: ["Chatbots", "Assistants"],
      },
      {
        icon: Workflow,
        title: "Workflow Automation",
        description:
          "I automate repetitive tasks such as sorting, summarizing, and drafting, so your team spends less time on manual work.",
        tags: ["Intelligent Automation", "LangGraph"],
      },
      {
        icon: Search,
        title: "AI Search & Knowledge",
        description:
          "Search that understands meaning, so people can find answers across your documents, content, and data.",
        tags: ["AI Search", "Content Workflows"],
      },
      {
        icon: MessagesSquare,
        title: "AI in Existing Products",
        description:
          "Already have a website, app, or internal tool? I add AI features to it without rebuilding what already works.",
        tags: ["Existing Apps", "API Integration"],
      },
      {
        icon: Cpu,
        title: "Machine Learning Models",
        description:
          "When a task needs a trained model, I build and evaluate it with Python tools such as scikit-learn, TensorFlow, and PyTorch.",
        tags: ["scikit-learn", "TensorFlow", "PyTorch"],
      },
      {
        icon: ShieldCheck,
        title: "Private & Local Models",
        description:
          "For sensitive data, I can run open models on your own infrastructure with Ollama, so your information stays with you.",
        tags: ["Ollama", "Docker", "Linux"],
      },
    ],
  },
  stack: {
    intro: {
      eyebrow: "My Tech Stack",
      title: "Tools I Use to Build AI Solutions",
      lead: "I match the model and tooling to your goals, data, and budget instead of defaulting to one vendor.",
    },
    groups: [
      {
        title: "LLM & AI Tooling",
        items: pick([
          "OpenAI",
          "LangChain",
          "LangGraph",
          "Ollama",
          "Hugging Face",
        ]),
      },
      {
        title: "Machine Learning",
        items: pick([
          "Python",
          "NumPy",
          "Pandas",
          "Scikit-learn",
          "TensorFlow",
          "PyTorch",
        ]),
      },
      {
        title: "Backend & Deployment",
        items: pick([
          "FastAPI",
          "Node.js",
          "PostgreSQL",
          "Redis",
          "Docker",
          "AWS",
        ]),
      },
    ],
  },
  faq: {
    intro: {
      eyebrow: "AI Solutions FAQs",
      title: "Questions About AI Projects",
      lead: "Quick answers to what clients usually ask before we add AI to a product or workflow.",
    },
    category: {
      id: "ai-llm-solutions",
      title: "AI & LLM Questions",
      icon: MessageCircleQuestion,
      items: [
        {
          question: "Which AI tools and models do you work with?",
          answer:
            "I work with OpenAI models, LangChain, LangGraph, Hugging Face, and Ollama, and I choose based on your goals, data, and budget.",
        },
        {
          question: "Can you add AI to my existing app or website?",
          answer:
            "Yes. I can add AI features to existing products through API integration, without rebuilding what already works.",
        },
        {
          question: "How do you handle wrong or made-up answers?",
          answer:
            "No AI system is perfect. I ground answers in your own data where possible and design the workflow so a person can review anything important.",
        },
        {
          question: "Can the AI run on my own servers?",
          answer:
            "For some projects, yes. I can run open models with Ollama on your infrastructure so sensitive data stays with you. I will tell you upfront if a project needs a hosted model instead.",
        },
      ],
    },
  },
  cta: {
    variant: "contact",
    label: "Plan your AI project",
    eyebrow: "Let’s Build It",
    title: "Let’s Plan Your AI Solution",
    text: "Share your workflow and I will reply with clear next steps.",
    primaryCta: { label: "Request a Consultation", href: "/schedule" },
    secondaryCta: { label: "Email Me", href: emailHref },
  },
};

export const serviceDetailPages: ServiceDetailPage[] = [
  webDevelopment,
  mobileAppDevelopment,
  aiLlmSolutions,
];

export function getServiceDetailPage(
  slug: string,
): ServiceDetailPage | undefined {
  return serviceDetailPages.find((page) => page.slug === slug);
}