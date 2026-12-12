"use client";

import { useState, useSyncExternalStore } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { WhatsAppCta } from "@/components/chat/WhatsAppCta";
import { cn } from "@/lib/utils";

const FOOTER_CLEARANCE_PX = 96;

function subscribeFooterLift(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function getFooterLiftSnapshot(): number {
  const minBottom = window.innerWidth >= 768 ? 24 : 16;
  const footer = document.querySelector("footer");
  if (!footer) return minBottom;
  const rect = footer.getBoundingClientRect();
  const overlap = window.innerHeight - rect.bottom + FOOTER_CLEARANCE_PX;
  return Math.max(minBottom, Math.round(overlap));
}

function getFooterLiftServerSnapshot(): number {
  return 16;
}

export function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const bottomPx = useSyncExternalStore(
    subscribeFooterLift,
    getFooterLiftSnapshot,
    getFooterLiftServerSnapshot,
  );

  return (
    <div
      className={cn(
        "fixed right-4 z-40 flex flex-col items-end gap-2.5 md:right-6",
        isChatOpen ? "left-4 md:left-auto" : "max-w-full",
      )}
      style={{
        bottom: `max(${bottomPx}px, env(safe-area-inset-bottom))`,
      }}
    >
      {!isChatOpen ? <WhatsAppCta /> : null}
      <ChatWidget isOpen={isChatOpen} onOpenChange={setIsChatOpen} />
    </div>
  );
}
