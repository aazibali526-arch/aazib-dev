import {
  BookOpen,
  House,
  Landmark,
  Rocket,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IntroContent } from "@/data/types";

export interface Industry {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const industriesSection: { intro: IntroContent } = {
  intro: {
    eyebrow: "INDUSTRIES I SERVE",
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
