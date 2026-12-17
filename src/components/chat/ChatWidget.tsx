"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Maximize2,
  Minus,
  Phone,
  RotateCcw,
  Send,
  User,
  X,
} from "lucide-react";
import { ServiceSelect, useToast } from "@/components/ui";

type WindowMode = "closed" | "open" | "minimized";

type VisitorInfo = {
  name: string;
  email: string;
  phone: string;
  service: string;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
};

type StoredSession = {
  leadId: string;
  visitor: VisitorInfo;
  messages: ChatMessage[];
};

const SESSION_KEY = "gwd_chatbot_session_v1";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s().-]{7,22}$/;

const EMPTY_FORM: VisitorInfo = {
  name: "",
  email: "",
  phone: "",
  service: "",
};

function formatNowTime(): string {
  const now = new Date();
  const hours = now.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 || 12;
  const mins = String(now.getMinutes()).padStart(2, "0");
  return `${h12}:${mins} ${ampm}`;
}

function isValidPhone(phone: string): boolean {
  if (!PHONE_CHARS_RE.test(phone)) return false;
  const digits = phone.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

function renderFormattedText(text: string): ReactNode[] {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const segments = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block">
        {segments.map((segment, segIdx) => {
          if (segment.startsWith("**") && segment.endsWith("**")) {
            return (
              <strong key={segIdx} className="font-semibold">
                {segment.slice(2, -2)}
              </strong>
            );
          }
          return <span key={segIdx}>{segment}</span>;
        })}
        {lineIdx < lines.length - 1 && line.trim() === "" ? (
          <span className="block h-1.5" />
        ) : null}
      </span>
    );
  });
}

function loadSavedSession(): StoredSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    if (
      parsed &&
      typeof parsed.leadId === "string" &&
      parsed.visitor &&
      typeof parsed.visitor.name === "string" &&
      Array.isArray(parsed.messages)
    ) {
      return parsed as StoredSession;
    }
    return null;
  } catch {
    return null;
  }
}

function persistSession(session: StoredSession | null): void {
  try {
    if (!session) {
      window.sessionStorage.removeItem(SESSION_KEY);
    } else {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota or private browsing restrictions
  }
}

export function ChatWidget() {
  const toast = useToast();

  const [windowMode, setWindowMode] = useState<WindowMode>("closed");
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(true);
  const [sessionHydrated, setSessionHydrated] = useState(false);

  // Visitor onboarding & lead state
  const [leadId, setLeadId] = useState<string | null>(null);
  const [visitor, setVisitor] = useState<VisitorInfo | null>(null);
  const [formState, setFormState] = useState<VisitorInfo>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [registering, setRegistering] = useState(false);

  // Active conversation state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(0);

  const nextMessageId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  // Auto-scroll message viewport when open and messages update
  useEffect(() => {
    if (windowMode !== "open") return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending, windowMode, leadId]);

  // Escape key closes/minimizes open chat smoothly
  useEffect(() => {
    if (windowMode !== "open") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setWindowMode("minimized");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [windowMode]);

  const openChatWindow = () => {
    let activeLeadId = leadId;

    // Restore saved session on first open (avoids SSR hydration mismatch & setState-in-effect)
    if (!sessionHydrated) {
      const saved = loadSavedSession();
      if (saved) {
        setLeadId(saved.leadId);
        setVisitor(saved.visitor);
        setMessages(saved.messages);
        msgCounterRef.current = Math.max(
          msgCounterRef.current,
          saved.messages.length + 1
        );
        activeLeadId = saved.leadId;
      }
      setSessionHydrated(true);
    }

    setShowWelcomeBubble(false);
    setWindowMode("open");

    window.setTimeout(() => {
      if (activeLeadId) {
        chatInputRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    }, 140);
  };

  const handleMinimize = () => {
    setWindowMode("minimized");
  };

  const handleClose = () => {
    setWindowMode("closed");
  };

  const handleResetChat = () => {
    setLeadId(null);
    setVisitor(null);
    setMessages([]);
    setFormState(EMPTY_FORM);
    setFormErrors({});
    setInput("");
    persistSession(null);
    toast.info("New conversation", "You can start fresh anytime.");
    window.setTimeout(() => nameInputRef.current?.focus(), 100);
  };

  const handleRegisterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (registering) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const phone = formState.phone.trim();
    const service = formState.service.trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!isValidPhone(phone)) {
      errors.phone = "Please enter a valid phone number (7–15 digits).";
    }
    if (!service) {
      errors.service = "Please choose the service you are interested in.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.warning(
        "Check your details",
        "Please complete all required fields accurately."
      );
      return;
    }

    setFormErrors({});
    setRegistering(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "register",
          visitor: { name, email, phone, service },
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        leadId?: string;
        visitor?: VisitorInfo;
        reply?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok || !data.leadId || !data.visitor) {
        if (data.fieldErrors) setFormErrors(data.fieldErrors);
        toast.error(
          "Could not start chat",
          data.error ?? "Please verify your details and try again."
        );
        return;
      }

      const initialMessages: ChatMessage[] = [
        {
          id: nextMessageId("bot"),
          role: "assistant",
          text:
            data.reply ??
            `Thanks, ${data.visitor.name}! How can I help you with **${data.visitor.service}** today?`,
          timestamp: formatNowTime(),
        },
      ];

      setLeadId(data.leadId);
      setVisitor(data.visitor);
      setMessages(initialMessages);
      persistSession({
        leadId: data.leadId,
        visitor: data.visitor,
        messages: initialMessages,
      });

      toast.success(
        "You're connected!",
        "Your details are saved and our AI assistant is ready to help."
      );

      window.setTimeout(() => chatInputRef.current?.focus(), 120);
    } catch {
      toast.error(
        "Connection error",
        "Unable to connect right now. Please try again."
      );
    } finally {
      setRegistering(false);
    }
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text) {
      toast.warning("Empty message", "Please type a question to send.");
      return;
    }
    if (sending) return;

    const userMsg: ChatMessage = {
      id: nextMessageId("user"),
      role: "user",
      text,
      timestamp: formatNowTime(),
    };

    const historyBeforeSend = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));

    const optimisticMessages = [...messages, userMsg];
    setMessages(optimisticMessages);
    setInput("");
    setSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          leadId,
          visitor,
          message: text,
          history: historyBeforeSend,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };

      const botReplyText =
        response.ok && data.ok && data.reply
          ? data.reply
          : (data.error ??
            "I'm having a brief issue reaching our AI engine right now. Please try again or contact our team at **info@getworlddigital.com** or **+1 713 659 9748**.");

      const botMsg: ChatMessage = {
        id: nextMessageId("bot"),
        role: "assistant",
        text: botReplyText,
        timestamp: formatNowTime(),
      };

      const finalMessages = [...optimisticMessages, botMsg];
      setMessages(finalMessages);

      if (leadId && visitor) {
        persistSession({
          leadId,
          visitor,
          messages: finalMessages,
        });
      }

      if (!response.ok || !data.ok) {
        toast.warning(
          "Temporary delay",
          "Showing fallback guidance—our team is also reachable directly."
        );
      }
    } catch {
      const fallbackMsg: ChatMessage = {
        id: nextMessageId("bot"),
        role: "assistant",
        text: "Sorry, I couldn't connect to the server just now. Please check your internet connection and try again, or contact us directly at **info@getworlddigital.com** or **+1 713 659 9748**.",
        timestamp: formatNowTime(),
      };
      const finalMessages = [...optimisticMessages, fallbackMsg];
      setMessages(finalMessages);
      if (leadId && visitor) {
        persistSession({ leadId, visitor, messages: finalMessages });
      }
      toast.error(
        "Connection error",
        "Could not reach our AI assistant. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const quickPrompts = visitor
    ? [
        `Tell me more about ${visitor.service}`,
        "How does pricing work?",
        "What is the typical timeline?",
        "I'm ready to book a consultation",
      ]
    : [];

  return (
    <>
      {/* ============================================================
          OPEN CHAT WINDOW
      ============================================================ */}
      {windowMode === "open" ? (
        <section
          role="dialog"
          aria-label="Get World Digital AI Chatbot"
          className="fixed right-3 bottom-4 z-50 flex h-[min(620px,calc(100dvh-2rem))] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-[#0284c7]/45 bg-white shadow-2xl shadow-black/45 transition-all duration-200 sm:right-6 sm:bottom-6 sm:w-[400px]"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-[#0284c7] via-[#091a30] to-[#16a34a] px-4 py-3.5 text-white">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 rounded-full bg-white p-0.5 shadow-md ring-2 ring-[#4ade80]/50">
                  <Image
                    src="/home/ai-agent-maya.jpg"
                    alt="Maya — Get World Digital AI Agent"
                    width={40}
                    height={40}
                    className="h-full w-full rounded-full object-cover object-[center_26%]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#091a30] bg-[#4ade80]"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold tracking-tight text-white">
                    Maya · Get World Digital
                  </h2>
                  <p className="flex items-center gap-1.5 text-[11px] text-teal-100/90">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                    Online · 24/7 AI Agent
                  </p>
                </div>
              </div>

              {/* Controls: Reset, Minimize, Close */}
              <div className="flex items-center gap-1">
                {leadId ? (
                  <button
                    type="button"
                    onClick={handleResetChat}
                    aria-label="Start new conversation"
                    title="New conversation"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={handleMinimize}
                  aria-label="Minimize chat"
                  title="Minimize"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close chat"
                  title="Close"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#4ade80] via-[#0284c7] to-[#22c55e]" />
          </div>

          {/* Body: First-Time Visitor Onboarding OR Live AI Chat */}
          {!leadId ? (
            <div className="flex flex-1 flex-col overflow-y-auto bg-[#f4f8f9] p-4">
              {/* Friendly Welcome Message */}
              <div className="mb-4 flex items-start gap-2.5">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#0284c7]/35 bg-white shadow-2xs">
                  <Image
                    src="/home/ai-agent-maya.jpg"
                    alt="Maya — AI Agent"
                    width={32}
                    height={32}
                    className="h-full w-full object-cover object-[center_26%]"
                  />
                </div>
                <div className="rounded-2xl rounded-tl-sm border border-slate-200/80 bg-white px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#091a30] shadow-xs">
                  <p className="font-semibold text-[#091a30]">
                    Hi! I&apos;m Maya — how can I help you today?
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    I&apos;m Get World Digital&apos;s 24/7 AI Agent. Share a few
                    quick details below so I can tailor recommendations for your
                    business and keep our team in the loop.
                  </p>
                </div>
              </div>

              {/* Visitor Info Collection Form */}
              <form
                onSubmit={handleRegisterSubmit}
                noValidate
                className="flex flex-1 flex-col rounded-2xl border border-[#12355b]/15 bg-white p-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="gwd-chat-name"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#091a30]"
                    >
                      <User className="h-3.5 w-3.5 text-[#0284c7]" />
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="gwd-chat-name"
                      type="text"
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                        setFormErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      placeholder="John Smith"
                      className={`w-full rounded-xl border bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#091a30] outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        formErrors.name
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200 focus:border-[#0284c7] focus:ring-[#0284c7]/12"
                      }`}
                    />
                    {formErrors.name ? (
                      <p className="mt-1 text-[11px] font-medium text-rose-600">
                        {formErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="gwd-chat-email"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#091a30]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#0284c7]" />
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="gwd-chat-email"
                      type="email"
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                        setFormErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      placeholder="john@company.com"
                      className={`w-full rounded-xl border bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#091a30] outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        formErrors.email
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200 focus:border-[#0284c7] focus:ring-[#0284c7]/12"
                      }`}
                    />
                    {formErrors.email ? (
                      <p className="mt-1 text-[11px] font-medium text-rose-600">
                        {formErrors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="gwd-chat-phone"
                      className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#091a30]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0284c7]" />
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="gwd-chat-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }));
                        setFormErrors((prev) => ({ ...prev, phone: "" }));
                      }}
                      placeholder="+1 713 555 0199"
                      className={`w-full rounded-xl border bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#091a30] outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        formErrors.phone
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
                          : "border-slate-200 focus:border-[#0284c7] focus:ring-[#0284c7]/12"
                      }`}
                    />
                    {formErrors.phone ? (
                      <p className="mt-1 text-[11px] font-medium text-rose-600">
                        {formErrors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="gwd-chat-service"
                      className="mb-1 block text-xs font-semibold text-[#091a30]"
                    >
                      Service Interested In{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <ServiceSelect
                      id="gwd-chat-service"
                      value={formState.service}
                      onChange={(val) => {
                        setFormState((prev) => ({ ...prev, service: val }));
                        setFormErrors((prev) => ({ ...prev, service: "" }));
                      }}
                      placeholder="Select a service..."
                      otherLabel="Other / Custom Inquiry"
                      hasError={Boolean(formErrors.service)}
                    />
                    {formErrors.service ? (
                      <p className="mt-1 text-[11px] font-medium text-rose-600">
                        {formErrors.service}
                      </p>
                    ) : null}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={registering}
                  className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0d9488] to-[#16a34a] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0284c7]/25 transition hover:from-[#0369a1] hover:to-[#15803d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{registering ? "Starting Chat..." : "Start Chatting"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-2.5 text-center text-[11px] text-slate-400">
                  Your information is kept private and used only to assist you.
                </p>
              </form>
            </div>
          ) : (
            <>
              {/* Verified Session Strip */}
              {visitor ? (
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 bg-[#e6f3f3]/80 px-4 py-2 text-[11.5px] text-[#091a30]">
                  <span className="flex min-w-0 items-center gap-1.5 truncate font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
                    <span className="truncate">
                      {visitor.name} ·{" "}
                      <span className="text-[#0284c7]">{visitor.service}</span>
                    </span>
                  </span>
                  <Link
                    href="/contact"
                    onClick={handleMinimize}
                    className="shrink-0 font-semibold text-[#16a34a] transition hover:underline"
                  >
                    Hire Us →
                  </Link>
                </div>
              ) : null}

              {/* Message List */}
              <div className="flex-1 space-y-3.5 overflow-y-auto bg-[#f4f8f9] px-4 py-4">
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`flex max-w-[88%] items-end gap-2 ${
                          isUser ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        {!isUser ? (
                          <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#0284c7]/35 bg-white shadow-2xs">
                            <Image
                              src="/home/ai-agent-maya.jpg"
                              alt="Maya — AI Agent"
                              width={28}
                              height={28}
                              className="h-full w-full object-cover object-[center_26%]"
                            />
                          </div>
                        ) : null}

                        <div
                          className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                            isUser
                              ? "rounded-br-sm bg-gradient-to-r from-[#0284c7] to-[#12355b] text-white shadow-sm shadow-[#0284c7]/25"
                              : "rounded-bl-sm border border-slate-200/80 bg-white text-[#091a30] shadow-xs"
                          }`}
                        >
                          {renderFormattedText(msg.text)}
                        </div>
                      </div>

                      <span
                        className={`mt-1 text-[10.5px] text-slate-400 ${
                          isUser ? "pr-1" : "pl-9"
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}

                {/* Starter Quick Prompts after initial greeting */}
                {messages.length === 1 && !sending ? (
                  <div className="pt-0.5 pl-9">
                    <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      Suggested Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="cursor-pointer rounded-full border border-[#0284c7]/25 bg-white px-3 py-1.5 text-left text-xs font-medium text-[#091a30] transition hover:border-[#0284c7] hover:bg-[#e6f3f3] hover:text-[#0284c7]"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Typing Indicator */}
                {sending ? (
                  <div className="flex items-end gap-2">
                    <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#0284c7]/35 bg-white shadow-2xs">
                      <Image
                        src="/home/ai-agent-maya.jpg"
                        alt="Maya is typing"
                        width={28}
                        height={28}
                        className="h-full w-full object-cover object-[center_26%]"
                      />
                    </div>
                    <div
                      aria-label="Assistant is typing"
                      className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-4 py-3 shadow-xs"
                    >
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#0284c7] [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#16a34a] [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#0284c7]" />
                    </div>
                  </div>
                ) : null}

                <div ref={messagesEndRef} />
              </div>

              {/* Message Composer Footer */}
              <div className="border-t border-slate-200/80 bg-white px-3.5 pt-2.5 pb-3">
                <form
                  onSubmit={handleChatSubmit}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={chatInputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={sending}
                    maxLength={2000}
                    placeholder="Type your message..."
                    aria-label="Type your message to Get World Digital AI Assistant"
                    className="flex-1 rounded-xl border border-slate-200 bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#091a30] outline-none transition placeholder:text-slate-400 focus:border-[#0284c7] focus:bg-white focus:ring-4 focus:ring-[#0284c7]/12 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    aria-label="Send message"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#0284c7] to-[#16a34a] text-white shadow-sm shadow-[#0284c7]/25 transition hover:from-[#0369a1] hover:to-[#15803d] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <Link
                    href="/contact"
                    onClick={handleMinimize}
                    className="font-medium text-[#0284c7] transition hover:underline"
                  >
                    Book a Consultation
                  </Link>
                  <a
                    href="tel:+17136599748"
                    className="inline-flex items-center gap-1 font-medium text-slate-500 transition hover:text-[#0284c7]"
                  >
                    <Phone className="h-3 w-3 text-[#0284c7]" />
                    +1 713 659 9748
                  </a>
                </div>
              </div>
            </>
          )}
        </section>
      ) : null}

      {/* ============================================================
          MINIMIZED CHAT BAR (Reopen / Close)
      ============================================================ */}
      {windowMode === "minimized" ? (
        <div className="fixed right-4 bottom-5 z-50 flex items-center gap-2 rounded-full border border-[#0284c7]/60 bg-gradient-to-r from-[#091a30] via-[#0d2340] to-[#0c2b35] py-1.5 pr-2 pl-2 text-white shadow-xl shadow-black/40 sm:right-6">
          <button
            type="button"
            onClick={openChatWindow}
            className="flex cursor-pointer items-center gap-2.5 pr-2 text-left"
            aria-label="Reopen chat window"
          >
            <div className="relative h-9 w-9 shrink-0 rounded-full bg-white p-0.5">
              <Image
                src="/home/ai-agent-maya.jpg"
                alt="Maya — AI Agent"
                width={36}
                height={36}
                className="h-full w-full rounded-full object-cover object-[center_26%]"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#091a30] bg-[#4ade80]"
              />
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-white">
                Maya · AI Agent
              </p>
              <p className="text-[10.5px] text-teal-200">Click to resume chat</p>
            </div>
            <Maximize2 className="ml-1 h-3.5 w-3.5 text-[#38bdf8]" />
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close minimized chat bar"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/75 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      {/* ============================================================
          CLOSED LAUNCHER: Welcome Bubble + Attached Chatbot Avatar
      ============================================================ */}
      {windowMode === "closed" ? (
        <div className="fixed right-4 bottom-5 z-50 flex items-end gap-3 sm:right-6 sm:bottom-6">
          {/* Initial Welcome Message Bubble beside the chatbot */}
          {showWelcomeBubble ? (
            <div className="relative flex items-center gap-2 rounded-2xl rounded-br-sm border border-[#0284c7]/40 bg-white py-2.5 pr-7 pl-4 text-[#091a30] shadow-xl shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284c7]">
              <button
                type="button"
                onClick={openChatWindow}
                className="cursor-pointer text-left text-xs font-semibold text-[#091a30] sm:text-[13px]"
              >
                Hi! I&apos;m Maya — how can I help today?
              </button>
              <button
                type="button"
                onClick={() => setShowWelcomeBubble(false)}
                aria-label="Dismiss welcome message"
                className="absolute top-1.5 right-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-[#091a30]"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : null}

          {/* Floating Chatbot Avatar Button (exact user-attached image) */}
          <button
            type="button"
            onClick={openChatWindow}
            aria-label="Open Get World Digital AI Chatbot"
            className="group relative flex h-15 w-15 cursor-pointer items-center justify-center rounded-full bg-white p-0.5 shadow-2xl shadow-[#0284c7]/45 ring-2 ring-[#4ade80]/60 transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:ring-[#16a34a] focus:outline-none focus:ring-4 focus:ring-[#0284c7]/40 sm:h-16 sm:w-16"
          >
            <Image
              src="/brand/chatbot-avatar.png"
              alt="Chat with Get World Digital AI Assistant"
              width={64}
              height={64}
              priority
              className="h-full w-full rounded-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-75" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0284c7]" />
            </span>
          </button>
        </div>
      ) : null}
    </>
  );
}
