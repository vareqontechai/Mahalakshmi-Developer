
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  Bot,
  Sparkles,
  Send,
  X,
  MessageCircle,
  ChevronDown,
  UserRound,
  List,
} from "lucide-react";

import { useEnquiry } from "@/components/enquiry/EnquiryProvider";

import {
  answer,
  questionCategories,
  chatbotProjects,
  type BotReply,
} from "@/data/chatbot";

import { site } from "@/data/site";

// ==================================================
// TYPES
// ==================================================

interface Msg {
  id: number;
  from: "user" | "bot";
  text: string;
  reply?: BotReply;
}

type ChatTab = "chat" | "questions";

// ==================================================
// WELCOME MESSAGE
// ==================================================

const WELCOME =
  "Hello! 👋 Welcome to Mahalaxmi Infra.\n\n" +
  "Thank you for your interest in our projects. " +
  "I'm here to help you with your queries.\n\n" +
  "How can I assist you today?";

// ==================================================
// BOT AVATAR
// ==================================================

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

// ==================================================
// CHAT WIDGET
// ==================================================

export default function ChatWidget() {
  const { openEnquiry } = useEnquiry();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [activeTab, setActiveTab] =
    useState<ChatTab>("questions");

  const [selectedProject, setSelectedProject] =
    useState("");

  const [expandedCategory, setExpandedCategory] =
    useState<number | null>(null);

  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 0,
      from: "bot",
      text: WELCOME,
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timerRef = useRef<number | null>(null);

  const projectName = chatbotProjects.find(
    (project) => project.slug === selectedProject
  )?.name;

  // ==================================================
  // AUTOMATIC SCROLLING
  // ==================================================

  useEffect(() => {
    if (activeTab === "chat" && open) {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [msgs, typing, open, activeTab]);

  // Clear the response timer when unmounted.

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Close chatbot using Escape key.

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open]);

  // ==================================================
  // HANDLE CUSTOMER QUESTIONS
  // ==================================================

  function ask(question: string) {
    const text = question.trim();

    if (!text || timerRef.current !== null) return;

    const userMessage: Msg = {
      id: nextId.current++,
      from: "user",
      text,
    };

    const reply = answer(
      text,
      selectedProject || undefined
    );

    setMsgs((messages) => [
      ...messages,
      userMessage,
    ]);

    setInput("");
    setTyping(true);
    setExpandedCategory(null);

    // Automatically display the conversation.

    setActiveTab("chat");

    timerRef.current = window.setTimeout(() => {
      const botMessage: Msg = {
        id: nextId.current++,
        from: "bot",
        text: reply.text,
        reply,
      };

      setMsgs((messages) => [
        ...messages,
        botMessage,
      ]);

      setTyping(false);
      timerRef.current = null;
    }, 450);
  }

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Mahalaxmi Infra virtual assistant"
          className="fixed bottom-24 left-3 right-3 z-[100] flex h-[min(42rem,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl sm:left-5 sm:right-auto sm:w-[400px]"
        >
          {/* =========================================
              CHATBOT HEADER
          ========================================== */}

          <div className="flex shrink-0 items-center justify-between bg-brand px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <Bot size={22} />

                <Sparkles
                  size={12}
                  className="absolute -right-0.5 -top-0.5 text-gold"
                />
              </span>

              <div>
                <p className="text-sm font-semibold">
                  Mahalaxmi Infra
                </p>

                <p className="text-[11px] text-white/70">
                  Virtual assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="cursor-pointer rounded-full p-1.5 transition hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          {/* =========================================
              PROJECT SELECTION
          ========================================== */}

          <div className="shrink-0 border-b border-neutral-200 bg-white px-3 py-2.5">
            <label
              htmlFor="chat-project"
              className="mb-1.5 block text-xs font-semibold text-brand"
            >
              Select your preferred project
            </label>

            <select
              id="chat-project"
              value={selectedProject}
              onChange={(e) =>
                setSelectedProject(e.target.value)
              }
              className="w-full cursor-pointer rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-xs text-brand outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            >
              <option value="">
                Select a project
              </option>

              {chatbotProjects.map((project) => (
                <option
                  key={project.slug}
                  value={project.slug}
                >
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {/* =========================================
              CHAT AND QUICK QUESTION TABS
          ========================================== */}

          <div
            role="group"
            aria-label="Chatbot views"
            className="grid shrink-0 grid-cols-2 border-b border-neutral-200 bg-white"
          >
            {/* Chat tab */}

            <button
              type="button"
              aria-pressed={activeTab === "chat"}
              onClick={() => setActiveTab("chat")}
              className={`flex cursor-pointer items-center justify-center gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition ${
                activeTab === "chat"
                  ? "border-brand bg-brand-light text-brand"
                  : "border-transparent text-neutral-500 hover:bg-neutral-50 hover:text-brand"
              }`}
            >
              <MessageCircle size={16} />
              Chat
            </button>

            {/* Quick questions tab */}

            <button
              type="button"
              aria-pressed={activeTab === "questions"}
              onClick={() =>
                setActiveTab("questions")
              }
              className={`flex cursor-pointer items-center justify-center gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition ${
                activeTab === "questions"
                  ? "border-brand bg-brand-light text-brand"
                  : "border-transparent text-neutral-500 hover:bg-neutral-50 hover:text-brand"
              }`}
            >
              <List size={17} />
              Quick Questions
            </button>
          </div>

          {/* =========================================
              MAIN CONTENT AREA

              Only one view is displayed at a time.
          ========================================== */}

          <div className="min-h-0 flex flex-1 flex-col overflow-hidden bg-neutral-50">

            {/* =======================================
                CHAT TAB
            ======================================== */}

            {activeTab === "chat" && (
              <div
                ref={listRef}
                aria-live="polite"
                className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 sm:p-4"
              >
                {msgs.map((message) => (
                  <div
                    key={message.id}
                    className={
                      message.from === "user"
                        ? "flex justify-end"
                        : "flex items-end justify-start gap-2"
                    }
                  >
                    {message.from === "bot" && (
                      <BotAvatar />
                    )}

                    <div
                      className={
                        message.from === "user"
                          ? "max-w-[85%] break-words rounded-2xl rounded-br-sm bg-brand px-3.5 py-2.5 text-sm text-white"
                          : "max-w-[85%] break-words rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm text-neutral-800 shadow-sm"
                      }
                    >
                      <p className="whitespace-pre-line leading-relaxed">
                        {message.text}
                      </p>

                      {/* Response links */}

                      {message.reply?.links && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {message.reply.links.map(
                            (link) =>
                              link.href.startsWith(
                                "http"
                              ) ? (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-full border border-brand px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                                >
                                  {link.label}
                                </a>
                              ) : (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  onClick={() =>
                                    setOpen(false)
                                  }
                                  className="rounded-full border border-brand px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                                >
                                  {link.label}
                                </Link>
                              )
                          )}
                        </div>
                      )}

                      {/* Enquiry action */}

                      {message.reply?.action ===
                        "enquiry" && (
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);

                            openEnquiry(
                              message.reply?.project,
                              message.reply?.brochure
                            );
                          }}
                          className="mt-3 cursor-pointer rounded-full bg-gold px-4 py-2 text-xs font-semibold text-white transition hover:bg-gold-dark"
                        >
                          {message.reply.actionLabel ||
                            "Contact Sales Team"}
                        </button>
                      )}

                      {/* WhatsApp action */}

                      {message.reply?.action ===
                        "whatsapp" && (
                        <a
                          href={`https://wa.me/${
                            site.whatsapp
                          }?text=${encodeURIComponent(
                            `Hello, I would like information about ${
                              message.reply.project ||
                              "your projects in Nagpur"
                            }.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#16803c] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                        >
                          <MessageCircle size={14} />
                          Chat on WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                ))}

                {/* Typing animation */}

                {typing && (
                  <div
                    className="flex items-end gap-2"
                    aria-label="Assistant is typing"
                  >
                    <BotAvatar />

                    <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400" />

                      <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:150ms]" />

                      <span className="h-2 w-2 animate-bounce rounded-full bg-neutral-400 [animation-delay:300ms]" />
                    </div>
                  </div>
                )}

                {/* Explore more questions */}

                {!typing && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTab("questions")
                      }
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-brand/30 bg-white px-4 py-2 text-xs font-semibold text-brand transition hover:bg-brand-light"
                    >
                      <List size={15} />
                      Explore more questions
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* =======================================
                QUICK QUESTIONS TAB
            ======================================== */}

            {activeTab === "questions" && (
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-3">

                {/* Welcome message */}

                <div className="mb-3 rounded-xl border border-brand/10 bg-white p-3 shadow-sm">
                  <div className="mb-2 flex items-center gap-2">
                    <Bot
                      size={19}
                      className="shrink-0 text-brand"
                    />

                    <p className="text-sm font-semibold text-brand">
                      Hello! 👋 Welcome
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-neutral-600">
                    Thank you for your interest in
                    Mahalaxmi Infra. Select your
                    preferred project and choose a
                    question below.
                  </p>
                </div>

                <p className="px-1 pb-1 text-xs font-semibold text-brand">
                  How can we assist you today?
                </p>

                {/* Question categories */}

                {questionCategories.map(
                  (category, index) => {
                    const isExpanded =
                      expandedCategory === index;

                    return (
                      <div
                        key={category.title}
                        className="overflow-hidden rounded-lg border border-neutral-200 bg-white"
                      >
                        {/* Category header */}

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`chat-category-${index}`}
                          onClick={() =>
                            setExpandedCategory(
                              isExpanded
                                ? null
                                : index
                            )
                          }
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-3 text-left text-xs font-semibold transition ${
                            isExpanded
                              ? "bg-brand text-white"
                              : "bg-brand-light text-brand hover:bg-brand/10"
                          }`}
                        >
                          <span>
                            {category.title}
                          </span>

                          <ChevronDown
                            size={16}
                            className={`shrink-0 transition-transform duration-200 ${
                              isExpanded
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>

                        {/* Expandable subquestions */}

                        <div
                          id={`chat-category-${index}`}
                          hidden={!isExpanded}
                          className="divide-y divide-neutral-100 bg-white"
                        >
                          {category.questions.map(
                            (question) => (
                              <button
                                key={question}
                                type="button"
                                disabled={typing}
                                onClick={() =>
                                  ask(question)
                                }
                                className="flex w-full cursor-pointer items-start gap-2.5 px-3 py-3 text-left text-xs leading-relaxed text-neutral-700 transition hover:bg-brand-light hover:text-brand disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />

                                <span>
                                  {question}
                                </span>
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    );
                  }
                )}

                <p className="px-1 pt-2 text-center text-[11px] leading-relaxed text-neutral-500">
                  Can't find your question? Type it
                  below or request a callback from
                  our sales team.
                </p>
              </div>
            )}
          </div>

          {/* =========================================
              CALLBACK BUTTON
          ========================================== */}

          <div className="shrink-0 border-t border-neutral-200 bg-white px-3 py-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openEnquiry(projectName);
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gold px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-gold-dark"
            >
              <UserRound size={16} />
              Request a Callback
            </button>
          </div>

          {/* =========================================
              MANUAL QUESTION INPUT
          ========================================== */}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex shrink-0 items-center gap-2 border-t border-neutral-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              aria-label="Type your question"
              placeholder="Type your question..."
              className="min-w-0 flex-1 rounded-full border border-neutral-300 px-4 py-2 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            />

            <button
              type="submit"
              disabled={typing || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gold text-white transition hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* =============================================
          FLOATING CHATBOT BUTTON
      ============================================== */}

      <button
        type="button"
        onClick={() =>
          setOpen((previous) => !previous)
        }
        aria-expanded={open}
        aria-label={
          open
            ? "Close chat"
            : "Open chat assistant"
        }
        className="fixed bottom-4 left-3 z-[100] flex h-11 w-11 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand text-white shadow-lg transition hover:scale-105 sm:bottom-5 sm:left-5 sm:h-14 sm:w-auto sm:pl-4 sm:pr-5"
      >
        <span className="relative">
          {open ? (
            <X size={24} />
          ) : (
            <Bot size={26} />
          )}

          {!open && (
            <Sparkles
              size={13}
              className="absolute -right-2 -top-2 text-gold"
            />
          )}
        </span>

        <span className="hidden text-sm font-semibold sm:inline">
          {open ? "Close" : "Ask us"}
        </span>
      </button>
    </>
  );
}
