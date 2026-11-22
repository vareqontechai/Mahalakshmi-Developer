"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send, X, MessageCircle } from "lucide-react";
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
    }, 450);
  }

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello, I have a question about your plots in Nagpur."
  )}`;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat assistant"
          className="fixed bottom-24 left-3 right-3 z-40 flex h-[min(32rem,calc(100svh-8rem))] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl sm:left-5 sm:right-auto sm:w-[380px]"
        >
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Ask us</p>
              <p className="text-[11px] text-white/70">Automatic answers about our projects</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1 transition hover:bg-white/10 cursor-pointer">
              <X size={20} />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-neutral-50 p-4" aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.from === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3.5 py-2 text-sm text-white"
                      : "max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-sm text-neutral-800 shadow-sm"
                  }
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

                  {m.reply?.links && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.reply.links.map((l) =>
                        l.href.startsWith("http") ? (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white">
                            {l.label}
                          </a>
                        ) : (
                          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white">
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
                      className="mt-2 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-gold-dark"
                    >
                      Book a site visit
                    </button>
                  )}
                  {m.reply?.action === "whatsapp" && (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-semibold text-white">
                      <MessageCircle size={14} /> Chat on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {typing && <p className="text-xs text-neutral-400">Typing...</p>}
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-neutral-200 bg-white px-3 py-2">
            {quickQuestions.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)} className="shrink-0 rounded-full border border-neutral-300 px-3 py-1 text-xs text-brand transition hover:border-gold hover:text-gold cursor-pointer">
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
            <button type="submit" aria-label="Send" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-white transition hover:bg-gold-dark cursor-pointer">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-5 left-5 z-40 flex h-14 items-center gap-2 rounded-full bg-brand px-5 text-white shadow-lg transition hover:scale-105 cursor-pointer"
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
        <span className="hidden text-sm font-semibold sm:inline">{open ? "Close" : "Ask us"}</span>
      </button>
    </>
  );
}