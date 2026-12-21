"use client";

import { useMutation } from "@tanstack/react-query";
import { SendHorizontal, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { api, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { PageLoader } from "./states";

type Message = { role: "user" | "model"; text: string };

const IDEAS = [
  "Which harvest is coming soonest?",
  "How much fertilizer does Boro rice need per bigha?",
  "Explain the life cycle of a mango tree",
  "সবচেয়ে কম দামের চাল কোনটা?",
];

/** Shows the reply as text. Only [title](/batches/id) links and **bold** are turned into elements. */
function Reply({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/batches\/[a-f0-9]{24}\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    if (link) return <Link key={i} href={link[2]} className="link link-primary font-semibold">{link[1]}</Link>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export function AssistantChat() {
  const { data, isPending: isChecking } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const ask = useMutation({
    mutationFn: (history: Message[]) => {
      // The server takes 20 messages at most, and a conversation must start with the user.
      const recent = history.slice(-19);
      return api<{ reply: string }>("/ai/chat", { method: "POST", body: { messages: recent } });
    },
    onSuccess: ({ reply }) => setMessages((current) => [...current, { role: "model", text: reply }]),
  });

  useEffect(() => {
    if (messages.length) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, ask.isPending, ask.isError]);

  function send(text: string) {
    const question = text.trim();
    if (!question || ask.isPending) return;
    // After a failed try, the unanswered question is replaced instead of sent twice.
    const history = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const next: Message[] = [...history, { role: "user", text: question }];
    setMessages(next);
    setDraft("");
    ask.mutate(next);
  }

  if (isChecking) return <PageLoader />;
  if (data?.user.role !== "user") {
    return (
      <div className="rounded-box border border-base-300 bg-base-200 p-8 text-center">
        <p className="mb-4 text-lg">
          {data ? "The Harvest Assistant is for buyer accounts." : "Login as a buyer to talk to the Harvest Assistant."}
        </p>
        {!data && <Link href="/login?next=/assistant" className="btn btn-primary">Login</Link>}
      </div>
    );
  }

  return (
    <div className="flex h-[65dvh] min-h-96 flex-col overflow-hidden rounded-box border border-base-300">
      <div className="flex-1 space-y-4 overflow-y-auto bg-base-200 p-4 sm:p-6" aria-live="polite">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <Sparkles className="size-9 text-primary" aria-hidden />
            <p className="text-lg">Ask about growing a crop, or tell me what you want to buy.</p>
            <div className="flex max-w-xl flex-wrap justify-center gap-2">
              {IDEAS.map((idea) => (
                <button key={idea} type="button" className="btn btn-sm h-auto py-2 font-normal" onClick={() => send(idea)}>
                  {idea}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map(({ role, text }, i) => (
          <div
            key={i}
            className={`w-fit max-w-[85%] whitespace-pre-line break-words rounded-box px-4 py-3 ${role === "user" ? "ml-auto bg-primary text-primary-content" : "border border-base-300 bg-base-100"}`}
          >
            {role === "user" ? text : <Reply text={text} />}
          </div>
        ))}
        {ask.isPending && (
          <div className="flex w-fit items-center gap-2 rounded-box border border-base-300 bg-base-100 px-4 py-3">
            <span className="loading loading-dots loading-sm" /> Preparing an answer
          </div>
        )}
        {ask.isError && (
          <div role="alert" className="flex w-fit flex-wrap items-center gap-3 rounded-box border border-error/30 bg-base-100 px-4 py-3">
            {errorMessage(ask.error)}
            <button type="button" className="btn btn-sm" onClick={() => send(messages.at(-1)!.text)}>
              Try again
            </button>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <form
        className="flex gap-2 border-t border-base-300 bg-base-100 p-3 max-lg:pr-16" // the theme button floats over this corner on small screens
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          send(draft);
        }}
      >
        <input
          className="input w-full"
          aria-label="Your question"
          placeholder="Ask about a crop or a harvest, in English or Bangla"
          maxLength={1000}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={!draft.trim() || ask.isPending} aria-label="Send">
          <SendHorizontal className="size-5" aria-hidden />
        </button>
      </form>
    </div>
  );
}
