"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles, Send, X, MessageCircle } from "lucide-react";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { answer, quickQuestions, type BotReply } from "@/data/chatbot";
import { site } from "@/data/site";

interface Msg {
  id: number;
  from: "user" | "bot";
  text: string;
  reply?: BotReply;
}

const WELCOME =
  "Hi! I can answer specific questions about our plots in Nagpur: projects, plot sizes, loans, documents, site visits and contact details.";

function BotAvatar({ size = 28 }: { size?: number }) {
  return (
    <span
      className="mb-1 flex shrink-0 items-center justify-center rounded-full bg-brand text-gold"
      style={{ width: size, height: size }}
    >
      <Bot size={Math.round(size * 0.58)} />
    </span>
  );
}

export default function ChatWidget() {
  const { openEnquiry } = useEnquiry();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: WELCOME }]);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  function ask(q: string) {
    const text = q.trim();
    if (!text || typing) return;
    setMsgs((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answer(text);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { id: nextId.current++, from: "bot", text: reply.text, reply }]);
      setTyping(false);
    }, 600);
  }

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello, I have a question about your plots in Nagpur."
  )}`;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Virtual assistant"
          className="fixed bottom-24 left-3 right-3 z-40 flex h-[min(32rem,calc(100svh-8rem))] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl sm:left-5 sm:right-auto sm:w-[380px]"
        >
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <Bot size={22} />
                <Sparkles size={12} className="absolute -right-0.5 -top-0.5 text-gold" />
              </span>
              <div>
                <p className="text-sm font-semibold">Virtual assistant</p>
                <p className="text-[11px] text-white/70">Instant answers about our projects</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 transition hover:bg-white/10 cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-neutral-50 p-4" aria-live="polite">
            {msgs.map((m) => (
              <div
                key={m.id}
                className={m.from === "user" ? "flex justify-end" : "flex items-end justify-start gap-2"}
              >
                {m.from === "bot" && <BotAvatar />}
                <div
                  className={
                    m.from === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3.5 py-2 text-sm text-white"
                      : "max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-sm text-neutral-800 shadow-sm"
                  }
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

                  {m.reply?.links && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.reply.links.map((l) =>
                        l.href.startsWith("http") ? (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                          >
                            {l.label}
                          </a>
                        ) : (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                          >
                            {l.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}

                  {m.reply?.action === "enquiry" && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openEnquiry();
                      }}
                      className="mt-2 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-gold-dark cursor-pointer"
                    >
                      Book a site visit
                    </button>
                  )}
                  {m.reply?.action === "whatsapp" && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-semibold text-white"
                    >
                      <MessageCircle size={14} /> Chat on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-2" aria-label="Assistant is typing">
                <BotAvatar />
                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-neutral-200 bg-white px-3 py-2">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                className="shrink-0 rounded-full border border-neutral-300 px-3 py-1 text-xs text-brand transition hover:border-gold hover:text-gold cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex gap-2 border-t border-neutral-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Type your question"
              placeholder="Type your question..."
              className="min-w-0 flex-1 rounded-full border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-white transition hover:bg-gold-dark cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        className="fixed bottom-5 left-5 z-40 flex h-14 items-center gap-2.5 rounded-full bg-brand pl-4 pr-5 text-white shadow-lg transition hover:scale-105 cursor-pointer"
      >
        <span className="relative">
          {open ? <X size={24} /> : <Bot size={26} />}
          {!open && <Sparkles size={13} className="absolute -right-2 -top-2 text-gold" />}
        </span>
        <span className="hidden text-sm font-semibold sm:inline">{open ? "Close" : "Ask us"}</span>
      </button>
    </>
  );
}