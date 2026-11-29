import type { IntroContent } from "@/data/types";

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
    eyebrow: "CLIENT FEEDBACK",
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