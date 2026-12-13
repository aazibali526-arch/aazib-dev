import type { PageCtaContent } from "@/components/sections/PageCta";
import type { CardImage } from "@/components/ui/Card";
import { stackItem, type StackGroup } from "@/data/techStack";
import type { ServiceId } from "@/lib/contactSchema";
import {
  Activity,
  BookOpen,
  BrainCircuit,
  ClipboardList,
  Code,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  Handshake,
  Heart,
  House,
  Landmark,
  Lightbulb,
  Mail,
  MessageCircleQuestion,
  MessagesSquare,
  MonitorSmartphone,
  Mountain,
  Phone,
  Puzzle,
  Rocket,
  Server,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";

// ---------- types ----------

export interface IntroContent {
  eyebrow?: string;
  title: string;
  lead?: string;
}

// ---------- site ----------

export type SocialNetwork = "instagram" | "facebook" | "github" | "linkedin";
export interface SocialProfile {
  network: SocialNetwork;
  label: string;
  href: string;
}
export interface Site {
  name: string;
  role: string;
  location: string;
  positioning: string;
  builtWith: string[];
  copyrightYear: number;
  email: string;
  phone: string;
  whatsapp?: string;
  socials: SocialProfile[];
}
export const site: Site = {
  name: "Aazib Ali",
  role: "Freelance Developer",
  location: "Islamabad, Pakistan",
  positioning:
    "Helping businesses streamline workflows and grow with fast websites, custom mobile applications, and AI solutions.",
  builtWith: ["Next.js", "Tailwind CSS"],
  copyrightYear: 2026,
  email: "aazibali.dev@gmail.com",
  phone: "+92 371 2426373",
  whatsapp: "+92 371 2426373",
  socials: [
    {
      network: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/aazib.dev/",
    },
    {
      network: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/", // OWNER: add Facebook profile URL
    },
    {
      network: "github",
      label: "GitHub",
      href: "https://github.com/aazibali526-arch",
    },
    {
      network: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aazib-ali-3a2646377",
    },
  ],
};

// ---------- nav ----------

export interface NavLink {
  label: string;
  href: string;
}
export interface NavGroup {
  label: string;
  href?: string;
  children: NavLink[];
}
export type NavItem = NavLink | NavGroup;
export interface FooterLinks {
  pages: NavLink[];
  services: NavLink[];
}
export const headerLinks: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "AI & LLM Solutions", href: "/services/ai-llm-solutions" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  {
    label: "Resources",
    children: [
      { label: "FAQs", href: "/faqs" },
      { label: "Schedule Consultation", href: "/schedule" },
    ],
  },
];
export const headerCta: NavLink = {
  label: "Contact Me",
  href: "/contact",
};
export const footerLinks: FooterLinks = {
  pages: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "FAQs", href: "/faqs" },
    { label: "Schedule Consultation", href: "/schedule" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile App Development", href: "/services/mobile-app-development" },
    { label: "AI & LLM Solutions", href: "/services/ai-llm-solutions" },
  ],
};
export const privacyLink: NavLink = {
  label: "Privacy Policy",
  href: "/privacy",
};

export interface PrivacySection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface PrivacyPage {
  metadata: Metadata;
  hero: HeroContent;
  effectiveDate: string;
  introduction: string[];
  sections: PrivacySection[];
}

export const privacyPage: PrivacyPage = {
  metadata: {
    title: { absolute: "Privacy Policy | Aazib Ali" },
    description:
      "Learn how Aazib Ali collects, uses, and protects personal information submitted through this website.",
  },
  hero: {
    eyebrow: "Privacy & Data",
    title: "Privacy Policy",
    lead: "Clear information about the data this website collects, why it is used, and the choices you have.",
  },
  effectiveDate: "December 13, 2026",
  introduction: [
    "This Privacy Policy explains how Aazib Ali (“we,” “us,” or “our”) collects, uses, and safeguards information when you visit or interact with this website.",
    "By using this website, you agree to the practices described below. If you do not agree, please discontinue use of the site.",
  ],
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "We collect information that you choose to provide and limited technical information needed to operate the website.",
      ],
      items: [
        "Contact and consultation details, including your name, email address, company, selected service, budget, and project information.",
        "Chat messages that you submit to the website assistant.",
        "Basic technical and usage data sent by your browser, such as IP address, device and browser information, requested pages, and security-related request data.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How We Use Your Information",
      items: [
        "Respond to questions, project inquiries, consultation requests, and support requests.",
        "Provide and improve the website, chat assistant, and requested services.",
        "Operate, secure, troubleshoot, and prevent abuse of the website.",
        "Comply with legal obligations and enforce reasonable terms and policies.",
      ],
    },
    {
      id: "forms-and-email",
      title: "Forms and Email Delivery",
      paragraphs: [
        "Information submitted through contact and consultation forms is delivered to us by email using Resend. The information is used for the purpose of responding to your inquiry and managing a potential project.",
        "Please do not submit passwords, payment details, confidential records, or other sensitive information through the forms or chat assistant.",
      ],
    },
    {
      id: "chat-assistant",
      title: "Chat Assistant",
      paragraphs: [
        "The chat assistant sends recent messages to Groq to generate a response. We do not use the assistant as a secret or sensitive data storage service.",
        "Your recent chat history may be stored in your browser’s session storage until you close or clear it. Do not include confidential or unnecessary personal information in a chat.",
      ],
    },
    {
      id: "cookies-and-storage",
      title: "Cookies and Browser Storage",
      paragraphs: [
        "This website may use browser storage for essential interface features, including preserving recent chat messages within the current browser session.",
        "We do not use browser storage to sell personal information. Your browser settings may allow you to view, manage, or remove stored data.",
      ],
    },
    {
      id: "third-parties",
      title: "Third-Party Services",
      paragraphs: [
        "The website may rely on trusted providers for hosting, email delivery, AI chat responses, maps, and communication tools. These providers process information only as needed to perform their services.",
        "If you choose to use a third-party service linked from this website, such as WhatsApp or a map provider, that service’s own privacy policy will apply.",
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      paragraphs: [
        "We retain personal information only for as long as reasonably necessary to respond to inquiries, maintain project records, meet legal obligations, and protect the website.",
        "Chat history stored by your browser can be removed by clearing the website data or closing the relevant browser session.",
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      paragraphs: [
        "We use reasonable administrative and technical safeguards to protect information. However, no internet-based system is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      id: "your-choices",
      title: "Your Choices",
      items: [
        "You may choose not to provide optional information in a form or chat.",
        "You may ask to access, correct, or delete personal information you have shared with us.",
        "You may disable browser storage or block third-party links and services at any time.",
      ],
    },
    {
      id: "policy-changes",
      title: "Changes to This Policy",
      paragraphs: [
        "We may update this policy as the website, services, or legal requirements change. The effective date at the top will indicate the latest revision.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        "For privacy questions or requests, contact us at aazibali.dev@gmail.com.",
      ],
    },
  ],
};

// ---------- hero ----------

export interface HeroContent {
  title: string;
  eyebrow?: string;
  lead?: string;
  primaryCta?: NavLink;
  secondaryCta?: NavLink;
}
export const homeHero: HeroContent = {
  eyebrow: "Open to Remote Work",
  title: "Hi, I’m Aazib. I Build Web, Mobile & AI Solutions.",
  lead: "I design and build fast websites, custom mobile applications, and AI solutions that streamline workflows and help your business grow.",
  primaryCta: { label: "Let's Work Together", href: "/contact" },
  secondaryCta: { label: "Explore My Work", href: "/portfolio" },
};

// ---------- process ----------

export interface ProcessStep {
  title: string;
  text: string;
  icon: LucideIcon;
}
export const processSection: { intro: IntroContent } = {
  intro: {
    eyebrow: "How I Work",
    title: "A Clear Path From Idea to Launch",
    lead: "Every project follows three clear stages, so you know what’s done and what comes next.",
  },
};
export const processSteps: ProcessStep[] = [
  {
    title: "Plan & Discover",
    text: "Understand goals, users, requirements, budget, scope, and milestones.",
    icon: ClipboardList,
  },
  {
    title: "Design & Build",
    text: "Design and develop the solution in short cycles, sharing progress regularly.",
    icon: Code,
  },
  {
    title: "Test, Launch & Support",
    text: "Test across devices and browsers, launch the project, and provide ongoing support.",
    icon: Rocket,
  },
];

// ---------- about ----------


export interface AboutFact {
  label: string;
  value: string;
}
export interface AboutIntroContent {
  eyebrow: string;
  title: string;
  bio: string[];
  facts: AboutFact[];
  image: CardImage;
  resumeCta: NavLink;
  socials: SocialProfile[];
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
  skills: {
    intro: IntroContent;
    groups: StackGroup[];
  };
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
    bio: [
      "I’m Aazib Ali, a Full-Stack and AI Developer based in Islamabad with a Computer Science background. I build web and mobile applications, REST APIs and backend systems, and I enjoy turning a technical challenge into something practical and reliable.",
      "Alongside freelance work, I now work as a System Engineer, which keeps me close to Linux, servers and security. I start by understanding the problem, then build clean, maintainable solutions that are easy to use.",
    ],
    facts: [
      { label: "Based in", value: "Islamabad, Pakistan" },
      { label: "Focus", value: "Full-Stack, Mobile & AI Development" },
      { label: "Currently", value: "System Engineer at Ace Micro" },
      { label: "Education", value: "Bachelor’s in Computer Science" },
    ],
    image: {
      src: "/images/about/aazib-ali-banner.jpeg",
      alt: "Aazib Ali, a full-stack and AI developer, seated at his desk with a laptop",
      width: 1195,
      height: 896,
    },
    resumeCta: { label: "Download Resume", href: "/resume.pdf" },
    socials: [
      {
        network: "github",
        label: "GitHub",
        href: "https://github.com/aazibali526-arch",
      },
      {
        network: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aazib-ali-3a2646377",
      },
    ],
  },
  skills: {
    intro: {
      eyebrow: "What I Work With",
      title: "Full-Stack, Mobile, AI & Systems Engineering Toolkit",
      lead: "From Next.js interfaces and cross-platform mobile apps to efficient Python backends, LLM workflows, and Linux servers, these are the core tools behind my work.",
    },
    groups: [
      {
        id: "about-frontend",
        title: "Frontend & Web UI",
        shortTitle: "Frontend",
        summary:
          "Fast, search-friendly web interfaces built for responsiveness, accessibility, and clean design systems.",
        items: [
          stackItem(
            "Next.js",
            "SSR & App Router",
            "Server-rendered React applications engineered for fast load times, clean routing, and strong technical SEO.",
          ),
          stackItem(
            "React",
            "Component UI",
            "Interactive web interfaces and reusable component architecture for dashboards and product frontends.",
          ),
          stackItem(
            "TypeScript",
            "Type-Safe Logic",
            "End-to-end static typing across UI, API schemas, and mobile codebases for reliable maintenance.",
          ),
          stackItem(
            "Tailwind CSS",
            "Design Systems",
            "Consistent, utility-first responsive styling with minimal CSS footprint across every breakpoint.",
          ),
        ],
      },
      {
        id: "about-mobile",
        title: "Mobile Applications",
        shortTitle: "Mobile",
        summary:
          "Cross-platform iOS and Android apps built from shared codebases with smooth native performance.",
        items: [
          stackItem(
            "React Native",
            "iOS & Android UI",
            "Native mobile screens and gestures built in TypeScript with shared web-to-mobile engineering patterns.",
          ),
          stackItem(
            "Expo",
            "Native APIs & OTA",
            "Rapid device integration for GPS, camera, notifications, and over-the-air updates.",
          ),
          stackItem(
            "Flutter",
            "Multi-Platform UI",
            "High-frame-rate cross-platform interfaces and custom widget systems for iOS and Android.",
          ),
          stackItem(
            "Dart",
            "Compiled App Logic",
            "Ahead-of-time compiled client logic keeping Flutter apps smooth across Android and iOS devices.",
          ),
        ],
      },
      {
        id: "about-backend-python",
        title: "Backend & Python APIs",
        shortTitle: "Backend & Python",
        summary:
          "Efficient Python and Node.js server logic paired with structured relational and document databases.",
        items: [
          stackItem(
            "Python",
            "Core Engineering",
            "My primary language for high-efficiency APIs, AI/ML pipelines, data workflows, and automation tooling.",
          ),
          stackItem(
            "FastAPI",
            "High-Speed APIs",
            "Async Python REST APIs with strict Pydantic validation and clean documentation for web, mobile, and AI.",
          ),
          stackItem(
            "Node.js",
            "Server Runtime",
            "Scalable JavaScript/TypeScript backend services, webhooks, and API integrations.",
          ),
          stackItem(
            "Express.js",
            "REST Middleware",
            "Lightweight API routing and middleware layers connecting client applications with data stores.",
          ),
          stackItem(
            "PostgreSQL",
            "Relational Data",
            "ACID-compliant relational databases for user accounts, SaaS workflows, and vector storage.",
          ),
          stackItem(
            "MongoDB",
            "Document Store",
            "Flexible document and geospatial storage powering mobile apps and dynamic product catalogs.",
          ),
        ],
      },
      {
        id: "about-ai-llms",
        title: "AI, Agents & LLMs",
        shortTitle: "AI & LLMs",
        summary:
          "Practical LLM assistants, RAG search, stateful workflows, and private on-premise model hosting.",
        items: [
          stackItem(
            "OpenAI",
            "GPT & Embeddings",
            "Reasoning models, structured tool calling, and embeddings integrated into real business workflows.",
          ),
          stackItem(
            "LangChain",
            "RAG & LCEL Chains",
            "Composable retrieval and prompt chains grounding assistant responses in your own documents.",
          ),
          stackItem(
            "LangGraph",
            "Stateful Agents",
            "Multi-step agent workflows with branching, memory, and reliable human-in-the-loop controls.",
          ),
          stackItem(
            "Groq",
            "Ultra-Fast Inference",
            "Low-latency LPU inference powering responsive conversational assistants and paper summarization.",
          ),
          stackItem(
            "Ollama",
            "Private Local LLMs",
            "Self-hosted open models running on private infrastructure so sensitive data stays in-house.",
          ),
          stackItem(
            "Hugging Face",
            "Open Models",
            "Open-weights transformers and specialized embeddings tailored for custom AI tasks.",
          ),
        ],
      },
      {
        id: "about-ml-data",
        title: "Data Science & ML",
        shortTitle: "Data & ML",
        summary:
          "Exploratory analysis, feature engineering, and predictive models trained and evaluated on real data.",
        items: [
          stackItem(
            "PyTorch",
            "Deep Learning",
            "Custom neural architectures, training loops, and fine-tuning for specialized ML tasks.",
          ),
          stackItem(
            "TensorFlow",
            "Neural Pipelines",
            "Production machine learning workflows for classification, forecasting, and vision applications.",
          ),
          stackItem(
            "Scikit-learn",
            "Classical ML",
            "Feature preprocessing, cross-validation, and interpretable classification and regression models.",
          ),
          stackItem(
            "XGBoost",
            "Tabular Prediction",
            "Gradient-boosted decision trees delivering calibrated probability scores on structured datasets.",
          ),
          stackItem(
            "Pandas",
            "Data Processing",
            "Exploratory data analysis, dataset cleaning, and automated transformation pipelines.",
          ),
          stackItem(
            "NumPy",
            "Vector Math",
            "Fast numerical array computation supporting ML preprocessing and similarity scoring.",
          ),
        ],
      },
      {
        id: "about-systems-devops",
        title: "Systems & Cloud",
        shortTitle: "Systems & Cloud",
        summary:
          "Linux administration, containerized deployments, reverse proxying, and automated CI/CD.",
        items: [
          stackItem(
            "Linux",
            "Systems Engineering",
            "Server administration, process hardening, and infrastructure reliability from my Systems Engineer work.",
          ),
          stackItem(
            "Docker",
            "Containers",
            "Reproducible service containers keeping web, Python, and AI workloads consistent in production.",
          ),
          stackItem(
            "Nginx",
            "Reverse Proxy & SSL",
            "Secure TLS termination, caching, and traffic routing across self-managed Linux servers.",
          ),
          stackItem(
            "Supabase",
            "Managed Postgres",
            "Hosted PostgreSQL, auth, and media storage accelerating full-stack web and mobile launches.",
          ),
          stackItem(
            "Vercel",
            "Edge Hosting",
            "Global CDN edge delivery and instant preview deployments for Next.js applications.",
          ),
          stackItem(
            "GitHub Actions",
            "CI/CD Pipelines",
            "Automated type checks, linting, and repeatable build workflows on every release.",
          ),
        ],
      },
    ],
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
    background: "closing",
    label: "What Drives Me",
    eyebrow: "My Perspective",
    title: "Always Curious, Always Building",
    text: "I believe meaningful work comes from curiosity, consistency, and a willingness to keep learning. Whether exploring a new technology or solving a technical challenge, I enjoy the process of turning knowledge into something useful.",
    primaryCta: { label: "Explore My Projects", href: "/portfolio" },
  },
};

// ---------- codeWindow ----------

export type CodeTone =
  | "text"
  | "muted"
  | "keyword"
  | "function"
  | "string"
  | "variable"
  | "property"
  | "comment";
export interface CodeWindowContent {
  title: string;
  tab: string;
  tabLanguage: string;
  ariaLabel: string;
  initialCode: string;
  suggestions: readonly string[];
  services: readonly string[];
  status: {
    branch: string;
    problems: string;
    line: string;
    column: string;
    spaces: string;
    language: string;
  };
}
export const codeWindow: CodeWindowContent = {
  title: "about-me.ts - aazib-dev",
  tab: "about-me.ts",
  tabLanguage: "TS",
  ariaLabel:
    "Animated TypeScript editor showing Aazib Ali's developer profile and rotating services.",
  initialCode: `const developer = {
  name: "Aazib Ali",
  role: "Full Stack & App Developer",
  location: "Pakistan",
};

// what I do
build("Web Development");`,
  suggestions: ["build", "buildSite", "buildApp"],
  services: [
    "Web Development",
    "Mobile App Development",
    "AI-Powered Applications",
    "API & Backend Development",
    "Building Digital Products",
  ],
  status: {
    branch: "main",
    problems: "0 problems",
    line: "Ln",
    column: "Col",
    spaces: "Spaces: 2",
    language: "TypeScript",
  },
};

// ---------- contact ----------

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
    background: "closing",
    label: "Start a conversation",
    eyebrow: "Let’s Build Something",
    title: "Your Next Big Idea Deserves a Great Start.",
    text: "Whether it’s a web application, mobile product, or AI-powered solution, let’s turn your vision into a working product. The first step is simply getting in touch.",
    primaryCta: { label: "Let’s Work Together", href: "#contact-form" },
    secondaryCta: { label: "Email Me", href: emailHref },
  },
};

// ---------- cta ----------

export interface ClosingCtaContent {
  title: string;
  text: string;
  cta: NavLink;
}
export const closingCta: ClosingCtaContent = {
  title: "Let’s Build Something That Works",
  text: "Tell me what you need and I will get back to you with clear next steps.",
  cta: { label: "Contact Me", href: "/contact" },
};

// ---------- faqs ----------

export interface FaqItem {
  question: string;
  answer: string;
}
export interface FaqCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  items: FaqItem[];
}
export interface FaqsPage {
  metadata: { title: string; description: string };
  hero: HeroContent;
  intro: IntroContent;
  cta: PageCtaContent;
}
export const faqsPage: FaqsPage = {
  metadata: {
    title: "FAQs",
    description:
      "Answers about full-stack web development, mobile apps and AI integration: services, pricing, timelines, MVPs, maintenance and how to start a project.",
  },
  hero: {
    eyebrow: "Got Questions?",
    title: "Everything You Need to Know Before We Build Together",
    lead: "From my development process and technical expertise to project timelines, pricing, and collaboration, find answers to the questions you might have before getting started.",
    primaryCta: { label: "Have a Project in Mind?", href: "/contact" },
    secondaryCta: { label: "Schedule a Consultation", href: "/schedule" },
  },
  intro: {
    title: "Frequently Asked Questions",
    lead: "Find answers to common questions about my full-stack development, mobile app development, and AI services. Whether you’re planning a new digital product, improving an existing application, or integrating AI into your business, here’s what you need to know before getting started.",
  },
  cta: {
    variant: "faq",
    label: "Get in touch",
    eyebrow: "Still Have Questions?",
    title: "Let’s Turn Your Idea Into Something Real.",
    text: "Whether you’re planning a web application, building a mobile app, or exploring AI-powered solutions, I’m here to help you figure out the right approach. Let’s discuss your project and make it happen.",
    primaryCta: { label: "Let’s Talk About Your Project", href: "/contact" },
    secondaryCta: { label: "Schedule a Consultation", href: "/schedule" },
    note: "Have a project in mind? Let’s discuss what’s possible.",
  },
};
export const faqCategories: FaqCategory[] = [
  {
    id: "general",
    title: "General Questions",
    icon: MessageCircleQuestion,
    items: [
      {
        question: "What services do you offer as a full-stack developer?",
        answer:
          "I offer full development services, covering frontend development, backend engineering, mobile application development, and AI-powered solutions. I can help you build everything from business websites and custom web applications to mobile apps, APIs, and intelligent software solutions.",
      },
      {
        question: "What types of projects can you develop?",
        answer:
          "I work on a variety of digital products, including business websites, SaaS platforms, web applications, mobile apps, eCommerce solutions, dashboards, API-driven platforms, and AI-powered applications. Each project is approached based on its specific requirements, users, and business goals.",
      },
      {
        question: "Can you handle both frontend and backend development?",
        answer:
          "Yes. I work across the entire development stack, from building responsive user interfaces to developing server-side logic, database architectures, API integrations, and authentication systems. This allows me to build complete applications rather than focusing on just one part of the product.",
      },
      {
        question: "Do you work with startups and small businesses?",
        answer:
          "Yes. I can work with startups, entrepreneurs, small businesses, and established companies looking to build or improve their digital products. Whether you need an MVP, a new business website, or a custom software solution, the development approach depends on your goals and requirements.",
      },
    ],
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Development",
    icon: MonitorSmartphone,
    items: [
      {
        question: "What technologies do you use for full-stack web development?",
        answer:
          "My development stack includes modern technologies such as JavaScript, TypeScript, React, Next.js, Node.js, and database technologies. The specific tools and frameworks depend on the project’s technical requirements, scalability needs, and long-term goals.",
      },
      {
        question: "Can you build custom web applications from scratch?",
        answer:
          "Yes. I can develop custom web applications from the ground up, including frontend interfaces, backend systems, database structures, user authentication, APIs, and third-party integrations. The goal is to create software that addresses your business requirements rather than relying on unnecessary features or generic templates.",
      },
      {
        question: "Can you develop SaaS applications?",
        answer:
          "Yes. I can help build SaaS products with features such as user authentication, subscription workflows, dashboards, role-based access, database management, and API integrations. Whether you’re validating an MVP or developing a larger platform, the architecture can be planned around your product’s requirements.",
      },
      {
        question: "Do you develop REST APIs and backend systems?",
        answer:
          "Yes. I develop backend systems and REST APIs that connect frontend applications, databases, and external services. This includes designing API endpoints, implementing authentication, managing application data, and integrating third-party platforms.",
      },
      {
        question: "Can you improve the performance and SEO of an existing website?",
        answer:
          "Yes. I can help improve website performance, technical SEO, responsive layouts, loading speed, and overall user experience. Depending on the existing website, this may include optimizing rendering, metadata, image delivery, Core Web Vitals, and technical structure.",
      },
      {
        question: "Do you develop Android and iOS mobile applications?",
        answer:
          "Yes. I provide mobile application development for projects targeting Android and iOS. The technology and development approach depend on the application requirements, desired platform coverage, and user experience goals.",
      },
      {
        question: "Can you build cross-platform mobile applications?",
        answer:
          "Yes. Cross-platform development allows an application to serve both Android and iOS users while sharing much of its underlying codebase. This can help streamline development and maintenance, depending on the project’s requirements.",
      },
      {
        question: "Can you convert an existing website into a mobile application?",
        answer:
          "Yes. An existing website or web application can be adapted into a mobile application. The right approach depends on its current architecture, required mobile features, performance expectations, and whether a mobile app is the right fit for your goals.",
      },
    ],
  },
  {
    id: "ai",
    title: "AI Development & Integration",
    icon: BrainCircuit,
    items: [
      {
        question: "What AI development services do you offer?",
        answer:
          "I offer AI development services focused on building intelligent applications and integrating AI capabilities into existing software. This includes AI-powered web applications, chatbot development, API-based AI integrations, intelligent automation, and custom AI features designed around specific business needs.",
      },
      {
        question: "Can you integrate ChatGPT or OpenAI API into my website or application?",
        answer:
          "Yes. I can integrate OpenAI APIs into websites, web applications, and mobile apps to add features such as AI chatbots, content generation, intelligent search, document processing, and automated workflows. The implementation depends on your use case and desired functionality.",
      },
      {
        question: "Can you build custom AI chatbots for businesses?",
        answer:
          "Yes. I can develop custom AI chatbots that help businesses automate customer interactions, answer frequently asked questions, retrieve relevant information, and assist users. Depending on the requirements, chatbot solutions can integrate with business data, APIs, and existing applications.",
      },
      {
        question: "Can you build AI-powered SaaS applications?",
        answer:
          "Yes. I can help develop AI-powered SaaS platforms that combine modern web technologies with artificial intelligence. Examples include AI content tools, intelligent assistants, document analysis platforms, and automated business solutions. Features and architecture are planned according to the product’s requirements.",
      },
      {
        question: "Can you integrate AI into an existing web or mobile application?",
        answer:
          "Yes. AI capabilities can be integrated into existing applications without necessarily rebuilding the entire product. I can help incorporate AI-powered chat, intelligent recommendations, automated data processing, and other AI features based on your application’s architecture.",
      },
    ],
  },
  {
    id: "hiring",
    title: "Hiring & Project Collaboration",
    icon: Handshake,
    items: [
      {
        question: "How can I hire a full-stack developer for my project?",
        answer:
          "You can contact me through my portfolio website and share your project requirements, goals, and expected functionality. I’ll review the details, discuss the technical approach, and determine how I can help bring your idea to life.",
      },
      {
        question: "How much does custom web and mobile app development cost?",
        answer:
          "The cost of web development and mobile app development depends on project complexity, required features, integrations, technology choices, and development scope. Share your requirements to receive a project-specific estimate.",
      },
      {
        question: "How long does it take to develop a website or mobile application?",
        answer:
          "Development timelines depend on the project’s size, functionality, technical complexity, and required integrations. A simple website generally requires less development time than a feature-rich SaaS platform or custom mobile application. I’ll provide a realistic timeline after reviewing your requirements.",
      },
      {
        question: "Can you develop an MVP for my startup idea?",
        answer:
          "Yes. I can help turn your startup idea into a Minimum Viable Product (MVP) by identifying essential features, selecting an appropriate technology stack, and building the core functionality needed to validate your product with real users.",
      },
      {
        question: "Do you provide website maintenance and ongoing development support?",
        answer:
          "Yes. Depending on the project requirements and agreed scope, I can help with bug fixes, performance improvements, feature updates, technical maintenance, and ongoing development support.",
      },
      {
        question: "Can you work with an existing development team?",
        answer:
          "Yes. I can collaborate with existing developers, designers, project managers, and other stakeholders. Whether you need additional development support, frontend or backend implementation, API integration, or AI development, I can contribute to your existing workflow.",
      },
      {
        question: "What information do you need before starting a development project?",
        answer:
          "To get started, I typically need an overview of your project, its primary goals, target audience, required features, preferred technologies (if any), and expected timeline. If you already have designs, documentation, or an existing application, those details can also help define the development scope.",
      },
      {
        question: "How can I get started with my web, mobile, or AI development project?",
        answer:
          "Getting started is simple. Contact me through my portfolio website and tell me about your idea, business requirements, or technical challenges. I’ll review your project, discuss possible solutions, and help determine the next steps.",
      },
    ],
  },
];

// ---------- industries ----------

export interface Industry {
  title: string;
  description: string;
  icon: LucideIcon;
}
export const industriesSection: { intro: IntroContent } = {
  intro: {
    eyebrow: "Industries I Serve",
    title: "Shaping Digital Solutions for Every Industry",
    lead: "Every industry has unique challenges. I build tailored web, mobile, and AI-powered solutions that help businesses streamline operations, improve customer experiences, and grow with technology.",
  },
};
export const industries: Industry[] = [
  {
    title: "Healthcare",
    description:
      "Digital platforms that simplify patient experiences and healthcare operations.",
    icon: Stethoscope,
  },
  {
    title: "Education",
    description:
      "Interactive learning platforms that make education more accessible.",
    icon: BookOpen,
  },
  {
    title: "E-Commerce & Retail",
    description:
      "Scalable online stores and smarter shopping experiences.",
    icon: ShoppingBag,
  },
  {
    title: "Finance & FinTech",
    description:
      "Secure digital products that simplify financial services and workflows.",
    icon: Landmark,
  },
  {
    title: "Real Estate",
    description:
      "Property platforms connecting buyers, sellers, and agents.",
    icon: House,
  },
  {
    title: "Startups & SaaS",
    description:
      "Custom MVPs and scalable products that turn ideas into market-ready solutions.",
    icon: Rocket,
  },
];

// ---------- projects ----------

export type ProjectSize = "large" | "medium" | "small";
export type ProjectSpan = 4 | 6 | 8 | 12;
export interface ProjectImage {
  desktop: string;
  tablet: string;
  mobile: string;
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
    lead: "A selection of my work, from mobile apps and machine learning models to AI tools and business websites.",
  },
  cta: {
    text: "Have an idea?",
    label: "Let’s Build Something",
    href: "/contact",
  },
};
// OWNER: link "#" is a placeholder until project detail pages exist.
// OWNER: screenshots use `image: { desktop, tablet, mobile, alt }`, one file per screen in /images/projects/.
// OWNER: Suraket and Mayfair Living need confirmed tech stack, your contribution, and (Mayfair) a link.
export const projects: Project[] = [
  {
    id: "paktrails",
    title: "PakTrails",
    tagline: "Explore Pakistan’s Trails. Plan Better. Hike Smarter.",
    description:
      "A hiking companion app for discovering Pakistani trails, tracking hikes live with GPS, planning multi-day trips and connecting with fellow hikers, with AI-driven recommendations.",
    category: "Full-Stack Mobile Application",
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
      desktop: "/images/projects/paktrails.png",
      tablet: "/images/projects/paktrails-tab.png",
      mobile: "/images/projects/paktrails-mob.png",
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
      desktop: "/images/projects/crashsense.png",
      tablet: "/images/projects/crashsense-tab.png",
      mobile: "/images/projects/crashsense-mob.png",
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
      desktop: "/images/projects/synthesia.png",
      tablet: "/images/projects/synthesia-tab.png",
      mobile: "/images/projects/synthesia-mob.png",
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
      desktop: "/images/projects/suraket.png",
      tablet: "/images/projects/suraket-tab.png",
      mobile: "/images/projects/suraket-mob.png",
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
      desktop: "/images/projects/mayfair-living.png",
      tablet: "/images/projects/mayfair-living-tab.png",
      mobile: "/images/projects/mayfair-living-mob.png",
      alt: "Mayfair Living website showing retirement community options",
    },
    icon: Heart,
  },
];

// ---------- schedule ----------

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
    primaryCta: { label: "Email Me", href: `mailto:${site.email}` },
    secondaryCta: { label: "Explore My Work", href: "/portfolio" },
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

// ---------- services ----------

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  linkLabel: string;
  icon: LucideIcon;
  image?: CardImage;
}
export interface ServicesSection {
  intro: IntroContent;
  cta: NavLink;
}
export const servicesSection: ServicesSection = {
  intro: {
    eyebrow: "Services & Solutions",
    title: "Websites, Apps & AI Built Around Your Goals",
    lead: "I take your idea from first sketch to a working product, so you get something that earns its place in your business.",
  },
  cta: { label: "Explore All Services", href: "/services" },
};
export const services: ServiceItem[] = [
  {
    slug: "web-development",
    icon: Code2,
    title: "Web Development",
    tagline: "Your Website, Built to Perform.",
    description:
      "I build fast, responsive websites with Next.js that rank in search and turn visitors into inquiries. You get clean code you own and can grow.",
    href: "/services/web-development",
    linkLabel: "Learn More →",
  },
  {
    slug: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App Development",
    tagline: "Apps People Keep Using.",
    description:
      "I build iOS and Android apps from first screen to store launch. You get a smooth, reliable app and a release process you can trust.",
    href: "/services/mobile-app-development",
    linkLabel: "Learn More →",
  },
  {
    slug: "ai-llm-solutions",
    icon: BrainCircuit,
    title: "AI & LLM Solutions",
    tagline: "Practical AI For Real Workflows.",
    description:
      "I add AI assistants, LLM integrations, and workflow automation to your existing tools. You get less manual work and answers your team can rely on.",
    href: "/services/ai-llm-solutions",
    linkLabel: "Learn More →",
  },
];

// ---------- servicesPage ----------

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

// ---------- tech ----------

export type TechHoverMode = "brand" | "white";
export type TechItem =
  | {
      name: string;
      logo: string;
      hoverMode: "brand";
    }
  | {
      name: string;
      logo: string;
      whiteLogo: string;
      hoverMode: "white";
    }
  | {
      name: string;
      type: "wordmark";
    };
export interface TechCategory {
  name: string;
  items: TechItem[];
}
export interface TechSection {
  label: string;
  categories: TechCategory[];
}
export const techSection: TechSection = {
  label: "Technologies",
  categories: [
    {
      name: "Programming Languages",
      items: [
        { name: "JavaScript", logo: "/images/tech/javascript.svg", hoverMode: "brand" },
        { name: "TypeScript", logo: "/images/tech/typescript.svg", hoverMode: "brand" },
        { name: "Python", logo: "/images/tech/python.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Frontend Development",
      items: [
        { name: "HTML", logo: "/images/tech/html5.svg", hoverMode: "brand" },
        { name: "CSS", logo: "/images/tech/css3.svg", hoverMode: "brand" },
        { name: "React", logo: "/images/tech/react.svg", hoverMode: "brand" },
        {
          name: "Next.js",
          logo: "/images/tech/nextdotjs.svg",
          whiteLogo: "/images/tech/nextdotjs-white.svg",
          hoverMode: "white",
        },
        { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Backend Development",
      items: [
        { name: "Node.js", logo: "/images/tech/nodedotjs.svg", hoverMode: "brand" },
        {
          name: "Express.js",
          logo: "/images/tech/express.svg",
          whiteLogo: "/images/tech/express-white.svg",
          hoverMode: "white",
        },
        { name: "FastAPI", logo: "/images/tech/fastapi.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Mobile Development",
      items: [
        { name: "Flutter", logo: "/images/tech/flutter.svg", hoverMode: "brand" },
        { name: "React Native", type: "wordmark" },
        {
          name: "Expo",
          logo: "/images/tech/expo.svg",
          whiteLogo: "/images/tech/expo-white.svg",
          hoverMode: "white",
        },
      ],
    },
    {
      name: "AI & Machine Learning",
      items: [
        {
          name: "Pandas",
          logo: "/images/tech/pandas.svg",
          whiteLogo: "/images/tech/pandas-white.svg",
          hoverMode: "white",
        },
        { name: "Scikit-learn", logo: "/images/tech/scikitlearn.svg", hoverMode: "brand" },
        { name: "TensorFlow", logo: "/images/tech/tensorflow.svg", hoverMode: "brand" },
        { name: "PyTorch", logo: "/images/tech/pytorch.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "LLM & AI Engineering",
      items: [
        { name: "LangChain", logo: "/images/tech/langchain.svg", hoverMode: "brand" },
        { name: "LangGraph", logo: "/images/tech/langgraph.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Databases",
      items: [
        { name: "PostgreSQL", logo: "/images/tech/postgresql.svg", hoverMode: "brand" },
        { name: "MongoDB", logo: "/images/tech/mongodb.svg", hoverMode: "brand" },
        { name: "Firebase", logo: "/images/tech/firebase.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "DevOps & Deployment",
      items: [
        { name: "Linux", logo: "/images/tech/linux.svg", hoverMode: "brand" },
        { name: "Docker", logo: "/images/tech/docker.svg", hoverMode: "brand" },
        { name: "Nginx", logo: "/images/tech/nginx.svg", hoverMode: "brand" },
        { name: "Git", logo: "/images/tech/git.svg", hoverMode: "brand" },
        {
          name: "GitHub",
          logo: "/images/tech/github.svg",
          whiteLogo: "/images/tech/github-white.svg",
          hoverMode: "white",
        },
      ],
    },
  ],
};

// ---------- testimonials ----------

export interface Testimonial {
  name: string;
  rating: number;
  review: string;
}
export interface TestimonialsSection {
  intro: IntroContent;
  labels: { carousel: string; previous: string; next: string };
}
export const testimonialsSection: TestimonialsSection = {
  intro: {
    eyebrow: "Client Feedback",
    title: "What Clients Say About My Work",
    lead: "Feedback on my approach to web, mobile, and AI solutions.",
  },
  labels: {
    carousel: "Client testimonials",
    previous: "Previous testimonial",
    next: "Next testimonial",
  },
};
export const testimonials: Testimonial[] = [
  {
    name: "Muhammad Tayyab",
    rating: 5,
    review: "Quick to respond, professional, and easy to work with.",
  },
  {
    name: "Shahid Gillani",
    rating: 5,
    review: "Understood the requirements and delivered exactly what we needed.",
  },
  {
    name: "Saad Saleem",
    rating: 5,
    review: "Great communication and solid technical work. Highly recommended.",
  },
  {
    name: "Saira Iftekhar",
    rating: 5,
    review: "Very responsive and genuinely cares about the quality of his work.",
  },
  {
    name: "Saba Zafar",
    rating: 5,
    review: "Reliable, skilled, and easy to collaborate with.",
  },
  {
    name: "Daniel Brooks",
    rating: 5,
    review: "Handled everything professionally. Really happy with the outcome.",
  },
  {
    name: "Oliver Bennett",
    rating: 5,
    review: "Quick turnaround, great attention to detail, and smooth communication.",
  },
  {
    name: "Ethan Wilson",
    rating: 5,
    review: "Knows his craft and takes ownership of the work. Would work with him again.",
  },
];
