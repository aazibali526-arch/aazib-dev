import { z } from "zod";

export const MAX_MESSAGES_KEPT = 12;
export const MAX_USER_MESSAGE_LENGTH = 500;
export const MAX_ASSISTANT_MESSAGE_LENGTH = 2000;
export const MAX_TOTAL_CHARS = 6000;
export const MAX_BODY_BYTES = 24_000;

const userMessageSchema = z
  .object({
    role: z.literal("user"),
    content: z.string().trim().min(1).max(MAX_USER_MESSAGE_LENGTH),
  })
  .strict();

const assistantMessageSchema = z
  .object({
    role: z.literal("assistant"),
    content: z.string().trim().min(1).max(MAX_ASSISTANT_MESSAGE_LENGTH),
  })
  .strict();

const chatMessageSchema = z.discriminatedUnion("role", [
  userMessageSchema,
  assistantMessageSchema,
]);

export const chatRequestSchema = z
  .object({
    messages: z
      .array(chatMessageSchema)
      .min(1)
      .max(50)
      .refine((items) => items[items.length - 1]?.role === "user", {
        message: "Last message must be from the user.",
      }),
  })
  .strict();

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type ChatRequestInput = z.infer<typeof chatRequestSchema>;

export function sanitizeMessages(messages: ChatMessageInput[]): ChatMessageInput[] {
  const kept = messages.slice(-MAX_MESSAGES_KEPT);
  let total = kept.reduce((sum, item) => sum + item.content.length, 0);

  while (kept.length > 1 && total > MAX_TOTAL_CHARS) {
    const removed = kept.shift();
    if (removed) {
      total -= removed.content.length;
    }
  }

  return kept;
}
