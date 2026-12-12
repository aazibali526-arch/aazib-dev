import { NextResponse, type NextRequest } from "next/server";
import { chatbot } from "@/data/chatbot";
import { checkRateLimit, getClientIp } from "@/lib/chat/rateLimit";
import {
  chatRequestSchema,
  MAX_BODY_BYTES,
  sanitizeMessages,
} from "@/lib/chat/schema";
import { SYSTEM_PROMPT } from "@/lib/chat/systemPrompt";

export const runtime = "nodejs";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
// Re-check Groq's deprecation page (https://console.groq.com/docs/deprecations) before changing or deploying.
const GROQ_MODEL = "llama-3.1-8b-instant";
const UPSTREAM_TIMEOUT_MS = 20_000;
const MAX_COMPLETION_TOKENS = 300;
const TEMPERATURE = 0.3;

function isSameOrigin(request: NextRequest): boolean {
  const hostHeader =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!hostHeader) return false;

  const expectedHost = hostHeader.split(",")[0]?.trim().toLowerCase();
  if (!expectedHost) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  return false;
}

function methodNotAllowed() {
  return NextResponse.json(
    { error: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export function GET() {
  return methodNotAllowed();
}
export function PUT() {
  return methodNotAllowed();
}
export function PATCH() {
  return methodNotAllowed();
}
export function DELETE() {
  return methodNotAllowed();
}
export function HEAD() {
  return methodNotAllowed();
}
export function OPTIONS() {
  return methodNotAllowed();
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const ip = getClientIp(request.headers);
  if (!checkRateLimit(ip).allowed) {
    return NextResponse.json(
      { error: chatbot.errors.rateLimit },
      { status: 429 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: chatbot.errors.invalid },
      { status: 400 },
    );
  }

  if (!rawBody || Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: chatbot.errors.invalid },
      { status: 400 },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: chatbot.errors.invalid },
      { status: 400 },
    );
  }

  const validated = chatRequestSchema.safeParse(parsedJson);
  if (!validated.success) {
    return NextResponse.json(
      { error: chatbot.errors.invalid },
      { status: 400 },
    );
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: chatbot.errors.generic },
      { status: 503 },
    );
  }

  const keptMessages = sanitizeMessages(validated.data.messages);

  const upstreamController = new AbortController();
  const timeoutId = setTimeout(
    () => upstreamController.abort(),
    UPSTREAM_TIMEOUT_MS,
  );
  const onClientAbort = () => upstreamController.abort();
  request.signal.addEventListener("abort", onClientAbort, { once: true });

  let upstreamResponse: Response;
  try {
    upstreamResponse = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...keptMessages,
        ],
        stream: true,
        temperature: TEMPERATURE,
        max_tokens: MAX_COMPLETION_TOKENS,
      }),
      signal: upstreamController.signal,
    });
  } catch {
    clearTimeout(timeoutId);
    request.signal.removeEventListener("abort", onClientAbort);
    return NextResponse.json(
      { error: chatbot.errors.generic },
      { status: 502 },
    );
  }

  if (!upstreamResponse.ok || !upstreamResponse.body) {
    clearTimeout(timeoutId);
    request.signal.removeEventListener("abort", onClientAbort);
    return NextResponse.json(
      { error: chatbot.errors.generic },
      { status: 502 },
    );
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = upstreamResponse.body.getReader();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || !line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (payload === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(payload) as {
                choices?: Array<{ delta?: { content?: string | null } }>;
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // Ignore malformed SSE chunks without breaking the stream.
            }
          }
        }
        controller.close();
      } catch {
        controller.close();
      } finally {
        clearTimeout(timeoutId);
        request.signal.removeEventListener("abort", onClientAbort);
        reader.releaseLock();
      }
    },
    cancel() {
      clearTimeout(timeoutId);
      request.signal.removeEventListener("abort", onClientAbort);
      upstreamController.abort();
      void reader.cancel();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
