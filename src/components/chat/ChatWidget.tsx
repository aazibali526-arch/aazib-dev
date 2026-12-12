"use client";

import {
  ArrowUpRight,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import {
  ChatMessage,
  type UiChatMessage,
} from "@/components/chat/ChatMessage";
import { Chip } from "@/components/ui/Chip";
import { fieldControlClasses, fieldStatusClasses } from "@/components/ui/Field";
import { chatbot } from "@/data/chatbot";
import { site } from "@/data/content";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "aazib_chat_history_v1";
const STORAGE_EVENT = "aazib-chat-storage";
const MAX_STORED_MESSAGES = 12;

interface ChatWidgetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function subscribeStorage(onChange: () => void) {
  window.addEventListener(STORAGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(STORAGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getStorageSnapshot(): string | null {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getStorageServerSnapshot(): string | null {
  return null;
}

function writeStoredMessages(messages: UiChatMessage[]): void {
  try {
    if (messages.length === 0) {
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      const completed = messages
        .filter((m) => m.content.trim().length > 0)
        .slice(-MAX_STORED_MESSAGES);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    }
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

function parseStoredMessages(raw: string | null): UiChatMessage[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is UiChatMessage =>
          typeof item === "object" &&
          item !== null &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string" &&
          item.content.trim().length > 0 &&
          typeof item.id === "string",
      )
      .slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

function getWhatsAppFallbackHref(): string | null {
  if (!site.whatsapp) return null;
  const digits = site.whatsapp.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(chatbot.whatsapp.prefillMessage)}`;
}

export function ChatWidget({ isOpen, onOpenChange }: ChatWidgetProps) {
  const panelId = useId();
  const inputId = useId();

  const storedRaw = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getStorageServerSnapshot,
  );
  const storedMessages = useMemo(
    () => parseStoredMessages(storedRaw),
    [storedRaw],
  );

  const [pendingExchange, setPendingExchange] = useState<UiChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const messages = useMemo(
    () =>
      pendingExchange.length > 0
        ? [...storedMessages, ...pendingExchange].slice(-MAX_STORED_MESSAGES)
        : storedMessages,
    [storedMessages, pendingExchange],
  );

  const launcherRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isNearBottomRef = useRef(true);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !isNearBottomRef.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, errorMessage, isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    isNearBottomRef.current = distanceFromBottom < 48;
  };

  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  };

  const sendMessage = useCallback(
    async (rawText: string, baseHistory?: UiChatMessage[]) => {
      const trimmed = rawText.trim();
      if (!trimmed || isStreaming) return;
      if (trimmed.length > chatbot.composer.maxLength) {
        setErrorMessage(chatbot.errors.invalid);
        return;
      }

      setErrorMessage(null);
      isNearBottomRef.current = true;

      const historyToSend = baseHistory ?? storedMessages;
      if (baseHistory) {
        writeStoredMessages(baseHistory);
      }

      const userMessage: UiChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
      };
      const assistantId = `a-${Date.now() + 1}`;
      const assistantPlaceholder: UiChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
      };

      setPendingExchange([userMessage, assistantPlaceholder]);
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      setIsStreaming(true);

      let accumulated = "";
      try {
        const apiMessages = [...historyToSend, userMessage]
          .slice(-MAX_STORED_MESSAGES)
          .map(({ role, content }) => ({ role, content }));

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          let serverError = chatbot.errors.generic;
          if (response.status === 429) {
            serverError = chatbot.errors.rateLimit;
          } else if (response.status === 400) {
            serverError = chatbot.errors.invalid;
          }
          writeStoredMessages([...historyToSend, userMessage]);
          setPendingExchange([]);
          setErrorMessage(serverError);
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (chunk) {
            accumulated += chunk;
            setPendingExchange([
              userMessage,
              { id: assistantId, role: "assistant", content: accumulated },
            ]);
          }
        }

        if (!accumulated.trim()) {
          writeStoredMessages([...historyToSend, userMessage]);
          setPendingExchange([]);
          setErrorMessage(chatbot.errors.empty);
        } else {
          writeStoredMessages([
            ...historyToSend,
            userMessage,
            { id: assistantId, role: "assistant", content: accumulated },
          ]);
          setPendingExchange([]);
          setLiveAnnouncement(accumulated);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          if (!accumulated.trim()) {
            writeStoredMessages([...historyToSend, userMessage]);
          } else {
            writeStoredMessages([
              ...historyToSend,
              userMessage,
              { id: assistantId, role: "assistant", content: accumulated },
            ]);
            setLiveAnnouncement(accumulated);
          }
          setPendingExchange([]);
        } else {
          writeStoredMessages([...historyToSend, userMessage]);
          setPendingExchange([]);
          setErrorMessage(chatbot.errors.generic);
        }
      } finally {
        abortControllerRef.current = null;
        setIsStreaming(false);
      }
    },
    [isStreaming, storedMessages],
  );

  const handleStop = () => {
    abortControllerRef.current?.abort();
  };

  const handleClear = () => {
    abortControllerRef.current?.abort();
    setPendingExchange([]);
    writeStoredMessages([]);
    setErrorMessage(null);
    setLiveAnnouncement("");
    textareaRef.current?.focus();
  };

  const handleRetry = () => {
    const lastUserIndex = [...storedMessages]
      .reverse()
      .findIndex((m) => m.role === "user");
    if (lastUserIndex === -1) {
      setErrorMessage(null);
      return;
    }
    const actualIndex = storedMessages.length - 1 - lastUserIndex;
    const lastUser = storedMessages[actualIndex];
    const prior = storedMessages.slice(0, actualIndex);
    void sendMessage(lastUser.content, prior);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const whatsAppHref = getWhatsAppFallbackHref();
  const showQuickReplies = messages.length === 0;
  const showCounter = input.length >= chatbot.composer.counterThreshold;

  return (
    <div className="flex w-full flex-col items-end">
      {isOpen ? (
        <section
          id={panelId}
          role="dialog"
          aria-label={chatbot.panel.dialogLabel}
          aria-modal="false"
          className={cn(
            "flex max-h-120 w-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card-hover md:max-h-128 md:w-96",
            "transition-[opacity,transform] duration-300 ease-smooth motion-reduce:transition-none",
          )}
        >
          <div className="hero flex items-center justify-between gap-3 border-b border-glass-eyebrow-border px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-circle border border-glass-eyebrow-border bg-glass-eyebrow-from text-white">
                <Sparkles aria-hidden="true" strokeWidth={2} className="size-4" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-base font-semibold leading-tight text-surface-50">
                  {chatbot.panel.title}
                </h2>
                <p className="truncate font-body text-xs font-normal text-on-glass">
                  {chatbot.panel.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={chatbot.panel.clearLabel}
                  title={chatbot.panel.clearLabel}
                  className="inline-flex size-11 items-center justify-center rounded-btn text-on-glass transition-colors duration-300 ease-smooth hover:bg-glass-eyebrow-from hover:text-white focus-visible:outline-white motion-reduce:transition-none"
                >
                  <RotateCcw aria-hidden="true" strokeWidth={2} className="size-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={chatbot.panel.closeLabel}
                className="inline-flex size-11 items-center justify-center rounded-btn text-on-glass transition-colors duration-300 ease-smooth hover:bg-glass-eyebrow-from hover:text-white focus-visible:outline-white motion-reduce:transition-none"
              >
                <X aria-hidden="true" strokeWidth={2} className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 space-y-3 overflow-y-auto bg-surface-50 p-4"
          >
            <ChatMessage
              message={{
                id: "greeting",
                role: "assistant",
                content: chatbot.panel.greeting,
              }}
            />

            {showQuickReplies ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {chatbot.quickReplies.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left focus-visible:rounded-pill"
                  >
                    <Chip
                      tone="soft"
                      className="cursor-pointer transition-colors duration-300 ease-smooth hover:border-blue-700 hover:bg-surface-100 motion-reduce:transition-none"
                    >
                      {prompt}
                    </Chip>
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isStreaming={
                  isStreaming &&
                  index === messages.length - 1 &&
                  message.role === "assistant"
                }
              />
            ))}

            {errorMessage ? (
              <div
                role="alert"
                className="rounded-card border border-error bg-white p-3 font-body text-xs text-error"
              >
                <p>{errorMessage}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="font-mono text-xs font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                  >
                    {chatbot.errors.retryLabel}
                  </button>
                  {whatsAppHref ? (
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                    >
                      {chatbot.errors.whatsappFallbackLabel}
                    </a>
                  ) : (
                    <Link
                      href="/contact"
                      className="font-mono text-xs font-medium text-blue-600 underline underline-offset-2 hover:text-blue-700"
                    >
                      {chatbot.errors.contactLabel}
                    </Link>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div aria-live="polite" className="sr-only">
            {liveAnnouncement}
          </div>

          <div className="border-t border-border bg-white p-3">
            <div className="flex items-end gap-2">
              <div className="relative flex-1">
                <label htmlFor={inputId} className="sr-only">
                  {chatbot.composer.inputLabel}
                </label>
                <textarea
                  ref={textareaRef}
                  id={inputId}
                  rows={1}
                  value={input}
                  maxLength={chatbot.composer.maxLength}
                  placeholder={chatbot.composer.placeholder}
                  onChange={(e) => {
                    setInput(e.target.value);
                    adjustTextareaHeight();
                  }}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    fieldControlClasses,
                    fieldStatusClasses.default,
                    "max-h-28 min-h-11 resize-none px-3 py-2.5 text-sm",
                  )}
                />
              </div>

              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label={chatbot.composer.stopLabel}
                  title={chatbot.composer.stopLabel}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-btn bg-ink-950 text-white transition-colors duration-300 ease-smooth hover:bg-ink-900 motion-reduce:transition-none"
                >
                  <Square aria-hidden="true" strokeWidth={2} className="size-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void sendMessage(input)}
                  disabled={input.trim().length === 0}
                  aria-label={chatbot.composer.sendLabel}
                  title={chatbot.composer.sendLabel}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-btn bg-blue-600 text-white transition-colors duration-300 ease-smooth hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
                >
                  <SendHorizontal
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-4"
                  />
                </button>
              )}
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-2">
              <p className="font-body text-xs font-normal text-slate-600">
                {chatbot.composer.disclaimer}
              </p>
              {showCounter ? (
                <span className="shrink-0 font-mono text-xs text-slate-600">
                  {input.length}/{chatbot.composer.maxLength}
                </span>
              ) : null}
            </div>
          </div>
        </section>
      ) : (
        <button
          ref={launcherRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-label={chatbot.launcher.ariaLabel}
          onClick={() => onOpenChange(true)}
          className={cn(
            "group inline-flex min-h-12 w-72 items-center justify-between gap-3 rounded-card border border-glass-eyebrow-border bg-blue-900 px-4 py-2.5 text-white shadow-card-hover md:w-96",
            "transition-[background-color,border-color,transform] duration-300 ease-smooth hover:border-code-accent hover:bg-blue-700 focus-visible:outline-white motion-reduce:transition-none",
          )}
        >
          <span className="flex items-center gap-2.5">
            <Sparkles
              aria-hidden="true"
              strokeWidth={2}
              className="size-4 shrink-0 text-code-accent"
            />
            <span className="font-mono text-sm font-medium leading-none text-white">
              {chatbot.launcher.label}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={2}
            className="size-4 shrink-0 text-on-glass transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          />
        </button>
      )}
    </div>
  );
}
