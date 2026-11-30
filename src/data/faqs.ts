import {
  BrainCircuit,
  Handshake,
  MessageCircleQuestion,
  MonitorSmartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PageCtaContent } from "@/components/sections/PageCta";
import type { HeroContent } from "@/data/hero";
import type { IntroContent } from "@/data/types";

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
    secondaryCta: { label: "Contact Me", href: "/contact" },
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
    secondaryCta: { label: "Get in Touch", href: "/contact" },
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