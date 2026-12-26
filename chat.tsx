"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { store } from "@/lib/store";
import type { ChatMessage } from "@/lib/tools";
import { Receipt } from "./receipt";

export function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat<ChatMessage>();
  const end = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  function ask(text: string) {
    if (!text.trim() || busy) return;
    sendMessage({ text: text.trim() });
    setInput("");
  }

  return (
    <section className="chat" aria-label="Ask about a product">
      <div className="messages" aria-live="polite">
        <p className="message assistant">{store.greeting}</p>
        {messages.length === 0 && (
          <div className="examples">
            {store.examples.map((example) => (
              <button key={example} type="button" onClick={() => ask(example)}>
                {example}
              </button>
            ))}
          </div>
        )}

        {messages.map((message) =>
          message.parts.map((part, index) => {
            const key = `${message.id}-${index}`;
            if (part.type === "text" && part.text.trim()) {
              return (
                <p key={key} className={`message ${message.role}`}>
                  {part.text}
                </p>
              );
            }
            if (part.type === "tool-checkCompatibility") {
              if (part.state === "output-available") {
                return (
                  <Receipt
                    key={key}
                    accessory={part.input.accessory}
                    device={part.input.device}
                    result={part.output}
                  />
                );
              }
              if (part.state === "output-error") {
                return (
                  <p key={key} className="status">
                    The compatibility check didn&apos;t go through. Try again in a minute.
                  </p>
                );
              }
              return busy ? (
                <p key={key} className="status">
                  Checking that it works
                </p>
              ) : null;
            }
            return null;
          }),
        )}

        {status === "submitted" && <p className="status">One moment</p>}
        {error && <p className="status">Something went wrong. Try again in a minute.</p>}
        <div ref={end} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(input);
        }}
      >
        <label htmlFor="question" className="hidden">
          Your question
        </label>
        <input
          id="question"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Will this work with my printer?"
          maxLength={500}
          autoComplete="off"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Ask
        </button>
      </form>
    </section>
  );
}
