import { ClipboardList, Code, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IntroContent } from "@/data/types";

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