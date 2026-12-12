"use client";

import { useState } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { WhatsAppCta } from "@/components/chat/WhatsAppCta";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6",
        isChatOpen ? "left-4 md:left-auto" : "max-w-full",
      )}
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      {!isChatOpen ? <WhatsAppCta /> : null}
      <ChatWidget isOpen={isChatOpen} onOpenChange={setIsChatOpen} />
    </div>
  );
}
