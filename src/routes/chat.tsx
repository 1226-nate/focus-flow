import { useChat } from "@ai-sdk/react";
import { createFileRoute } from "@tanstack/react-router";
import { DefaultChatTransport } from "ai";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import logo from "@/assets/logo.png";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { ResponsibleAiNotice } from "@/components/responsible-ai-notice";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chatbot — AI Workplace Assistant" },
      {
        name: "description",
        content:
          "Chat with an always-on workplace assistant about productivity, writing, brainstorming, time management and research.",
      },
      { property: "og:title", content: "AI Workplace Chatbot" },
      {
        property: "og:description",
        content: "A friendly, professional AI assistant for everyday workplace questions.",
      },
    ],
  }),
  component: ChatPage,
});

const suggestions = [
  "Help me structure a difficult conversation with a teammate",
  "Brainstorm five ideas to cut our meeting load",
  "How do I prioritise when everything is urgent?",
  "Draft a polite nudge for an overdue deliverable",
];

function ChatPage() {
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const [text, setText] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport,
    onError: () => toast.error("The assistant is unavailable right now. Please try again."),
  });

  const busy = status === "submitted" || status === "streaming";

  const submit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || busy) return;
    setText("");
    void sendMessage({ text: trimmed });
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] w-full max-w-4xl flex-col px-4 py-4 sm:px-6 sm:py-6">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Assistant avatar"
            width={40}
            height={40}
            className="size-10 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold sm:text-xl">AI Workplace Chatbot</h1>
            <p className="truncate text-xs text-muted-foreground">
              Session-only conversation · nothing is stored
            </p>
          </div>
        </div>
        <Badge variant="secondary" className="shrink-0 rounded-full">
          Guest
        </Badge>
      </header>

      <div className="glass-panel mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl">
        <Conversation className="min-h-0 flex-1">
          <ConversationContent className="gap-4">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
                <img src={logo} alt="" width={56} height={56} className="size-14" />
                <div>
                  <p className="font-display text-base font-semibold">
                    How can I help you work better today?
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ask about writing, planning, research or anything workplace-related.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => submit(s)}
                      className="rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <Message from={message.role} key={message.id}>
                  <MessageContent>
                    {message.parts.map((part, i) =>
                      part.type === "text" ? (
                        <MessageResponse key={`${message.id}-${i}`}>{part.text}</MessageResponse>
                      ) : null,
                    )}
                  </MessageContent>
                </Message>
              ))
            )}
            {status === "submitted" && <Shimmer className="text-sm">Thinking…</Shimmer>}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <div className="border-t p-3 sm:p-4">
          <PromptInput
            onSubmit={(message, event) => {
              event.preventDefault();
              submit(message.text || text);
            }}
          >
            <PromptInputTextarea
              value={text}
              onChange={(e) => setText(e.currentTarget.value)}
              placeholder="Ask about productivity, writing, planning or research…"
            />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit status={status} disabled={!text.trim() && !busy} />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>

      <ResponsibleAiNotice className="mt-4" />
    </div>
  );
}
