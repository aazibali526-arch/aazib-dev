"use client";

import { chatbot } from "@/data/chatbot";
import { site } from "@/data/content";
import { cn } from "@/lib/utils";

export function WhatsAppCta() {
  const rawNumber = site.whatsapp?.replace(/\D/g, "") ?? "";

  if (!rawNumber) {
    return null;
  }

  const href = `https://wa.me/${rawNumber}?text=${encodeURIComponent(chatbot.whatsapp.prefillMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={chatbot.whatsapp.buttonLabel}
      title={chatbot.whatsapp.buttonLabel}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-card border border-success bg-success px-3.5 py-2.5 text-white shadow-card-hover",
        "transition-[background-color,border-color,transform] duration-300 ease-smooth hover:border-ink-950 hover:bg-ink-950 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none",
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 shrink-0"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      <span className="font-mono text-sm font-medium leading-none">
        {chatbot.whatsapp.buttonLabel}
      </span>
    </a>
  );
}
