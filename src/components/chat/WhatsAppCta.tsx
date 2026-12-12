"use client";

import { MessageCircle, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { chatbot } from "@/data/chatbot";
import { site } from "@/data/content";
import { cn } from "@/lib/utils";

const DISMISS_STORAGE_KEY = "aazib_whatsapp_dismissed_v1";
const DISMISS_EVENT = "aazib-whatsapp-dismiss";

function subscribeDismiss(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DISMISS_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getDismissSnapshot(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getDismissServerSnapshot(): boolean {
  return true;
}

export function WhatsAppCta() {
  const dismissed = useSyncExternalStore(
    subscribeDismiss,
    getDismissSnapshot,
    getDismissServerSnapshot,
  );

  const rawNumber = site.whatsapp?.replace(/\D/g, "") ?? "";

  if (!rawNumber || dismissed) {
    return null;
  }

  const href = `https://wa.me/${rawNumber}?text=${encodeURIComponent(chatbot.whatsapp.prefillMessage)}`;

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(DISMISS_EVENT));
  };

  return (
    <aside
      aria-label={chatbot.whatsapp.heading}
      className={cn(
        "flex w-72 flex-col gap-3 rounded-card border border-border bg-white p-4 shadow-card md:w-96",
        "transition-[border-color,box-shadow] duration-500 ease-smooth hover:border-border-strong hover:shadow-card-hover motion-reduce:transition-none",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-btn border border-success/20 bg-success/10 text-success">
          <MessageCircle aria-hidden="true" strokeWidth={2} className="size-5" />
        </span>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={chatbot.whatsapp.dismissLabel}
          className="-mr-2 -mt-2 inline-flex size-11 items-center justify-center rounded-btn text-slate-600 transition-colors duration-300 ease-smooth hover:text-ink-900 motion-reduce:transition-none"
        >
          <X aria-hidden="true" strokeWidth={2} className="size-4" />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-display text-base font-semibold leading-snug text-ink-900">
          {chatbot.whatsapp.heading}
        </h2>
        <p className="font-body text-sm font-normal leading-normal text-slate-600">
          {chatbot.whatsapp.body}
        </p>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-btn border-2 border-blue-600 bg-blue-600 px-4 py-2.5 font-mono text-sm font-medium text-white transition-colors duration-500 ease-smooth hover:border-blue-700 hover:bg-blue-700 motion-reduce:transition-none"
      >
        <MessageCircle aria-hidden="true" strokeWidth={2} className="size-4" />
        <span>{chatbot.whatsapp.buttonLabel}</span>
      </a>
    </aside>
  );
}
