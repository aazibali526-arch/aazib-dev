import { z } from "zod";

export const serviceIds = ["web", "mobile", "ai", "custom", "other"] as const;

export type ServiceId = (typeof serviceIds)[number];

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Use 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(200, "Use 200 characters or fewer.")
    .pipe(z.email("Enter a valid email address.")),
  company: z.string().trim().max(120, "Use 120 characters or fewer."),
  service: z.enum(serviceIds, { error: "Choose a service." }),
  budget: z.string().trim().max(80, "Use 80 characters or fewer."),
  details: z
    .string()
    .trim()
    .min(10, "Share a few details about your project.")
    .max(3000, "Keep details under 3,000 characters."),
  hpCheck: z.string().max(200).optional(),
});

export type ContactFormValues = z.input<typeof contactSchema>;