import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  safeValidateUIMessages,
  streamText,
  toUIMessageStream,
} from "ai";
import { instructions } from "@/lib/instructions";
import { model } from "@/lib/model";
import { tools, type ChatMessage } from "@/lib/tools";

export const maxDuration = 60;

// Every message costs you a little, so these keep one chat from growing without end.
const MAX_MESSAGES = 20;
const MAX_CHARACTERS = 40_000;

const size = (messages: ChatMessage[]) => JSON.stringify(messages).length;

/** Keeps the latest messages, starting with one from the customer. */
function latest(messages: ChatMessage[]) {
  let recent = messages.slice(-MAX_MESSAGES);
  while (recent.length > 1 && (recent[0].role !== "user" || size(recent) > MAX_CHARACTERS)) {
    recent = recent.slice(1);
  }
  return recent;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const checked = await safeValidateUIMessages<ChatMessage>({ messages: body?.messages });
  if (!checked.success) {
    return new Response("Send a list of messages.", { status: 400 });
  }

  const messages = latest(checked.data);
  if (size(messages) > MAX_CHARACTERS) {
    return new Response("That message is too long.", { status: 413 });
  }

  const result = streamText({
    model,
    instructions,
    messages: await convertToModelMessages(messages, { tools, ignoreIncompleteToolCalls: true }),
    tools,
    stopWhen: isStepCount(8),
    maxOutputTokens: 2000,
    abortSignal: request.signal,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) => {
        console.error(error);
        return "Something went wrong. Try again in a minute.";
      },
    }),
  });
}
