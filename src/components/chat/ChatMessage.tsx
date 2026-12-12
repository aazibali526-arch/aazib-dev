import { chatbot } from "@/data/chatbot";
import { cn } from "@/lib/utils";

export interface UiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatMessageProps {
  message: UiChatMessage;
  isStreaming?: boolean;
}

export function ChatMessage({ message, isStreaming = false }: ChatMessageProps) {
  const isUser = message.role === "user";
  const showTypingDots = !isUser && isStreaming && message.content.length === 0;

  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "max-w-xs rounded-card px-3.5 py-2.5 font-body text-sm font-normal leading-relaxed whitespace-pre-wrap break-words",
          isUser
            ? "bg-blue-600 text-white"
            : "border border-border bg-white text-slate-600 shadow-card",
        )}
      >
        {showTypingDots ? (
          <span
            className="inline-flex items-center gap-1 py-1"
            aria-label={chatbot.panel.title}
          >
            <span className="size-1.5 rounded-circle bg-slate-600 motion-safe:animate-pulse" />
            <span
              className="size-1.5 rounded-circle bg-slate-600 motion-safe:animate-pulse"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="size-1.5 rounded-circle bg-slate-600 motion-safe:animate-pulse"
              style={{ animationDelay: "300ms" }}
            />
          </span>
        ) : (
          message.content
        )}
      </div>
    </div>
  );
}
