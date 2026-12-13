"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactPage } from "@/data/content";
import { checkRateLimit, getClientIp } from "@/lib/chat/rateLimit";
import { contactSchema } from "@/lib/contactSchema";

export type ContactResult =
  | { success: true }
  | { success: false; error: "validation" | "delivery" };

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: "validation" };

  const data = parsed.data;
  if (data.hpCheck) return { success: true };

  const ip = getClientIp(await headers());
  if (!checkRateLimit(`contact:${ip}`).allowed) {
    return { success: false, error: "delivery" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return { success: false, error: "delivery" };

  const serviceLabel =
    contactPage.formSection.form.fields.service.options.find(
      (option) => option.value === data.service,
    )?.label ?? data.service;

  const text = [
    `Name: ${singleLine(data.fullName)}`,
    `Email: ${data.email}`,
    `Company: ${singleLine(data.company) || "Not provided"}`,
    `Service: ${serviceLabel}`,
    `Budget: ${singleLine(data.budget) || "Not provided"}`,
    "",
    "Project details:",
    data.details,
  ].join("\n");

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New project inquiry from ${singleLine(data.fullName)}`,
      text,
    });
    return error ? { success: false, error: "delivery" } : { success: true };
  } catch {
    return { success: false, error: "delivery" };
  }
}