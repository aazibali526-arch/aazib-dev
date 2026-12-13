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
import type { Metadata } from "next";
import type { PageCtaContent } from "@/components/sections/PageCta";
import {
  site,
  type FaqCategory,
  type HeroContent,
  type IntroContent,
} from "@/data/content";
import { stackItem, type StackGroup } from "@/data/techStack";
import { buildPageMetadata } from "@/lib/seo";

export type ServiceMotif = "web" | "mobile" | "ai";

export interface ServiceCapability {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceDetailPage {
  slug: string;
  motif: ServiceMotif;
  metadata: Metadata;
  hero: HeroContent;
  capabilities: {
    intro: IntroContent;
    badge: string;
    /** First item is the highlighted (featured) card. */
    items: ServiceCapability[];
  };
  stack: {
    defaultSummary: string;
    intro: IntroContent;
    groups: StackGroup[];
  };
  faq: { intro: IntroContent; category: FaqCategory };
  cta: PageCtaContent;
}

const emailHref = `mailto:${site.email}`;

const webDevelopment: ServiceDetailPage = {
  slug: "web-development",
  motif: "web",
  metadata: buildPageMetadata({
    title: { absolute: "Next.js Web Development Services | Aazib Ali" },
    description:
      "Fast, SEO-ready Next.js websites and full-stack web apps built in Islamabad for founders and remote teams. Clean code you own and can scale.",
    path: "/services/web-development",
  }),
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
    defaultSummary:
      "Select any technology to see how Next.js, Python APIs, Shopify, and cloud tooling combine for speed, SEO, and maintainability.",
    intro: {
      eyebrow: "Web Tech Stack",
      title: "Modern Web Stack Built for Speed, SEO & Scale",
      lead: "Every frontend framework, Python or Node.js backend, database, and hosting layer is chosen to ship fast Next.js apps, editable CMS sites, and reliable Shopify storefronts.",
    },
    groups: [
      {
        id: "frontend",
        title: "Frontend & UI Architecture",
        shortTitle: "Frontend",
        summary:
          "Fast, accessible interfaces tuned for Core Web Vitals and organic search visibility.",
        items: [
          stackItem(
            "Next.js",
            "SSR & App Router",
            "Server-rendered React pages, clean URLs, and metadata structured for fast indexing and Core Web Vitals.",
          ),
          stackItem(
            "React",
            "Component UI",
            "Modular, interactive interfaces and client-side workflows built for complex web apps and SaaS dashboards.",
          ),
          stackItem(
            "TypeScript",
            "Type-Safe Logic",
            "End-to-end static typing across UI, API contracts, and forms so features stay predictable as your site grows.",
          ),
          stackItem(
            "Tailwind CSS",
            "Design Systems",
            "Lean, responsive styling with zero CSS bloat, keeping mobile and desktop pages crisp and fast.",
          ),
        ],
      },
      {
        id: "cms-commerce-auth",
        title: "CMS, Commerce & Auth",
        shortTitle: "CMS & Commerce",
        summary:
          "Self-editable marketing pages, high-converting storefronts, and secure user accounts.",
        items: [
          stackItem(
            "Shopify",
            "E-Commerce Stores",
            "Custom storefronts, product templates, and checkout integrations you can run day to day.",
          ),
          stackItem(
            "Headless CMS",
            "Editable Content",
            "Structured content models so your team can publish pages, blogs, and media without touching code.",
          ),
          stackItem(
            "Clerk",
            "User Auth & Roles",
            "Production-ready sign-in, session security, and multi-user permissions for SaaS and member portals.",
          ),
          stackItem(
            "MySQL",
            "CMS Databases",
            "Dependable relational storage powering custom business backends and traditional CMS setups.",
          ),
        ],
      },
      {
        id: "backend-data",
        title: "Backend, Python & Databases",
        shortTitle: "Backend & Python",
        summary:
          "High-efficiency Python and Node.js server logic paired with structured relational and document databases.",
        items: [
          stackItem(
            "Python",
            "Backend & Automation",
            "Clean, efficient Python services for data-heavy web backends, background automation, and AI-ready APIs.",
          ),
          stackItem(
            "FastAPI",
            "High-Speed Python APIs",
            "Async Python REST APIs with strict Pydantic validation and automatic OpenAPI docs for modern web apps.",
          ),
          stackItem(
            "Node.js",
            "Server Runtime",
            "High-throughput backend services, webhooks, and scheduled jobs powering custom web applications.",
          ),
          stackItem(
            "Express.js",
            "REST Middleware",
            "Clean, well-documented API endpoints connecting your frontend with internal tools and third-party services.",
          ),
          stackItem(
            "PostgreSQL",
            "Relational Data",
            "ACID-compliant relational storage for SaaS accounts, transactions, reporting, and complex queries.",
          ),
          stackItem(
            "MongoDB",
            "Document Store",
            "Flexible schema storage suited for evolving product catalogs, user activity, and content-heavy apps.",
          ),
        ],
      },
      {
        id: "cloud-delivery",
        title: "Cloud, Storage & Delivery",
        shortTitle: "Cloud & Delivery",
        summary:
          "Edge caching, managed data storage, containers, and automated deployments with zero downtime.",
        items: [
          stackItem(
            "Vercel",
            "Edge Hosting",
            "Global CDN edge caching, instant preview links, and zero-config Next.js deployments.",
          ),
          stackItem(
            "Supabase",
            "Postgres & Realtime",
            "Managed PostgreSQL with row-level security, file storage, and real-time subscriptions out of the box.",
          ),
          stackItem(
            "Docker",
            "Containers",
            "Consistent production environments so Python and Node.js backends run identically from local to cloud.",
          ),
          stackItem(
            "Nginx",
            "Reverse Proxy & SSL",
            "Fast static caching, SSL termination, and clean traffic routing on self-managed Linux servers.",
          ),
          stackItem(
            "AWS",
            "Cloud Infrastructure",
            "Scalable compute, S3 media storage, and managed databases for growing web platforms.",
          ),
          stackItem(
            "GitHub Actions",
            "CI/CD Pipelines",
            "Automated type checks, tests, and safe deployments on every code update.",
          ),
        ],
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
  metadata: buildPageMetadata({
    title: { absolute: "Mobile App Development with React Native | Aazib Ali" },
    description:
      "Custom iOS and Android apps built with React Native, Expo, and Flutter in Islamabad. Reliable APIs, offline sync, and store-ready releases.",
    path: "/services/mobile-app-development",
  }),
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
    defaultSummary:
      "Select any technology to see how React Native, Flutter, Python/FastAPI backends, and store pipelines power your mobile app.",
    intro: {
      eyebrow: "Mobile Tech Stack",
      title: "Cross-Platform Mobile Stack for iOS & Android",
      lead: "Built around React Native, Expo, and Flutter backed by high-efficiency Python and Node.js APIs, real-time sync, and automated store releases.",
    },
    groups: [
      {
        id: "mobile-frameworks",
        title: "Cross-Platform Frameworks",
        shortTitle: "Frameworks",
        summary:
          "Shared codebases delivering native-feeling iOS and Android interfaces without double the build cost.",
        items: [
          stackItem(
            "React Native",
            "iOS & Android UI",
            "Native mobile views and gestures from one TypeScript codebase, sharing logic cleanly with web apps.",
          ),
          stackItem(
            "Expo",
            "Native APIs & OTA",
            "Camera, location, push notifications, and over-the-air updates without native build friction.",
          ),
          stackItem(
            "Flutter",
            "Multi-Platform UI",
            "Pixel-consistent custom animations and 60fps rendering across both iOS and Android devices.",
          ),
          stackItem(
            "Dart",
            "Compiled App Logic",
            "Ahead-of-time compiled mobile logic keeping Flutter screens fast and responsive on mid-range phones.",
          ),
          stackItem(
            "TypeScript",
            "Type-Safe State",
            "Predictable navigation params, API responses, and offline state across your mobile codebase.",
          ),
          stackItem(
            "iOS & Android",
            "Native Platform Parity",
            "Adaptive layouts, native gestures, and permissions tailored for both Apple and Google ecosystems.",
          ),
        ],
      },
      {
        id: "mobile-backend",
        title: "Python & Mobile Backends",
        shortTitle: "Python & Backend",
        summary:
          "Efficient Python and Node.js APIs paired with real-time databases built for mobile connectivity.",
        items: [
          stackItem(
            "Python",
            "Backend & AI Logic",
            "Clean Python services powering mobile recommendation engines, data workflows, and AI assistants.",
          ),
          stackItem(
            "FastAPI",
            "High-Speed APIs",
            "Lightweight, validated Python endpoints delivering low-latency mobile feeds, auth, and AI responses.",
          ),
          stackItem(
            "Node.js",
            "Realtime Services",
            "Scalable REST backends, webhook handlers, and background notifications for mobile apps.",
          ),
          stackItem(
            "Firebase",
            "Push & Realtime Sync",
            "Cloud Messaging push alerts, real-time listeners, and analytics tailored for mobile engagement.",
          ),
          stackItem(
            "Supabase",
            "Postgres & Storage",
            "Managed Postgres, media buckets, and row-level auth ready for mobile and web clients alike.",
          ),
          stackItem(
            "MongoDB",
            "Flexible App Data",
            "Fast document queries and geospatial indexing for location-aware and content-driven apps.",
          ),
        ],
      },
      {
        id: "device-integrations",
        title: "Auth, Maps & Integrations",
        shortTitle: "Auth & Maps",
        summary:
          "Secure user sessions, live GPS tracking, and reliable third-party mobile integrations.",
        items: [
          stackItem(
            "Clerk",
            "Mobile Auth",
            "Frictionless sign-in, token refresh, and account management built for React Native and Expo.",
          ),
          stackItem(
            "Google Maps",
            "Live GPS & Routes",
            "Interactive map layers, route tracking, and location search for travel, delivery, and field apps.",
          ),
          stackItem(
            "PostgreSQL",
            "Geospatial & Sync",
            "Reliable relational data and spatial queries backing user profiles, bookings, and activity logs.",
          ),
          stackItem(
            "REST APIs",
            "Payments & Media",
            "Clean integration with your existing company backend, payment gateways, and external services.",
          ),
        ],
      },
      {
        id: "release-delivery",
        title: "Testing, CI/CD & Store Launch",
        shortTitle: "Store Launch",
        summary:
          "Automated build pipelines taking your app and its backend cleanly through store approval and updates.",
        items: [
          stackItem(
            "Android",
            "Play Console Builds",
            "Signed AAB bundles, background service tuning, and device compatibility across Android versions.",
          ),
          stackItem(
            "App Store & Play",
            "Store Deployment",
            "End-to-end submission prep, store guidelines, versioning, and post-launch hotfix rollouts.",
          ),
          stackItem(
            "GitHub Actions",
            "Release Automation",
            "Automated type checks, build previews, and repeatable release workflows after launch.",
          ),
          stackItem(
            "Docker",
            "Backend Containers",
            "Reliable containerized Python and Node.js APIs keeping your live app backend stable under load.",
          ),
        ],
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
  metadata: buildPageMetadata({
    title: { absolute: "Custom AI & LLM Development Services | Aazib Ali" },
    description:
      "Practical AI assistants, RAG pipelines, and LangChain LLM workflows integrated into your web or mobile app. Built in Islamabad for remote teams.",
    path: "/services/ai-llm-solutions",
  }),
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
    defaultSummary:
      "Select any technology to see how Python engineering, LLM orchestration, ML models, and private hosting come together.",
    intro: {
      eyebrow: "AI & LLM Tech Stack",
      title: "Production AI Stack Powered by Python, LLMs & FastAPI",
      lead: "I combine efficient Python engineering with the right language models, agent workflows, and vector backends to deliver grounded, private, and cost-effective AI systems.",
    },
    groups: [
      {
        id: "llm-agents",
        title: "LLMs, Agents & Private Models",
        shortTitle: "LLMs & Agents",
        summary:
          "Production chat assistants, RAG search, stateful agents, and self-hosted private models.",
        items: [
          stackItem(
            "OpenAI",
            "GPT & Embeddings",
            "Frontier reasoning, tool calling, and vector embeddings tuned for accuracy and predictable cost.",
          ),
          stackItem(
            "LangChain",
            "RAG & LCEL Chains",
            "Composable retrieval and prompt pipelines grounding LLM answers in your own documents and data.",
          ),
          stackItem(
            "LangGraph",
            "Stateful Agents",
            "Multi-step agent workflows with branching, retries, memory, and human-in-the-loop checkpoints.",
          ),
          stackItem(
            "Groq",
            "Ultra-Fast Inference",
            "Sub-second LLaMA and Mixtral inference for real-time assistants and responsive document analysis.",
          ),
          stackItem(
            "Hugging Face",
            "Open Models",
            "Open-weights transformers, embedding models, and domain-specific checkpoints without vendor lock-in.",
          ),
          stackItem(
            "Ollama",
            "Private Local LLMs",
            "Self-hosted open models running on your own servers so sensitive business data never leaves your network.",
          ),
        ],
      },
      {
        id: "python-apis",
        title: "Python AI & API Engineering",
        shortTitle: "Python & APIs",
        summary:
          "High-efficiency Python pipelines, strict schema validation, and streaming AI endpoints.",
        items: [
          stackItem(
            "Python",
            "Core AI Engineering",
            "My primary language for production AI pipelines, data workflows, model serving, and backend automation.",
          ),
          stackItem(
            "FastAPI",
            "Streaming AI APIs",
            "Async Python endpoints with token streaming and clean OpenAPI docs for web and mobile clients.",
          ),
          stackItem(
            "Pydantic",
            "Structured Outputs",
            "Strict JSON schema validation ensuring LLM extractions and API payloads never break downstream tools.",
          ),
          stackItem(
            "Pandas",
            "Data Processing",
            "Dataset cleaning, feature engineering, and automated reporting before data hits your models.",
          ),
          stackItem(
            "NumPy",
            "Vector Math",
            "High-speed numerical arrays powering similarity scoring, embeddings math, and ML preprocessing.",
          ),
          stackItem(
            "Streamlit",
            "Rapid AI Apps",
            "Interactive internal AI tools, data explorers, and model demos shipped quickly for team testing.",
          ),
        ],
      },
      {
        id: "machine-learning",
        title: "Machine Learning & Modeling",
        shortTitle: "Machine Learning",
        summary:
          "Custom predictive models trained, balanced, and evaluated with measurable accuracy.",
        items: [
          stackItem(
            "PyTorch",
            "Deep Learning",
            "Custom model training, fine-tuning, and evaluation when off-the-shelf APIs aren’t enough.",
          ),
          stackItem(
            "TensorFlow",
            "Neural Pipelines",
            "Production machine learning models for classification, forecasting, and computer vision tasks.",
          ),
          stackItem(
            "Scikit-learn",
            "Classical ML",
            "Fast, interpretable classification, clustering, and preprocessing pipelines with measurable metrics.",
          ),
          stackItem(
            "XGBoost",
            "Tabular Prediction",
            "High-accuracy gradient-boosted models with class probability scores for structured business data.",
          ),
        ],
      },
      {
        id: "memory-deployment",
        title: "Memory, Caching & Deployment",
        shortTitle: "Memory & Infra",
        summary:
          "Vector-ready storage, fast response caching, and isolated containers built for production uptime.",
        items: [
          stackItem(
            "PostgreSQL",
            "Data & pgvector",
            "Unified storage for conversation history, user permissions, and semantic vector embeddings.",
          ),
          stackItem(
            "Redis",
            "Cache & Queues",
            "Semantic response caching, rate limiting, and background queues for heavy AI jobs.",
          ),
          stackItem(
            "Docker",
            "Isolated Containers",
            "Reproducible Python, model, and API containers that deploy cleanly across cloud or on-prem servers.",
          ),
          stackItem(
            "Linux",
            "Self-Hosted & Cloud",
            "Hardened Ubuntu/Linux server administration for private AI workloads and predictable hosting costs.",
          ),
        ],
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