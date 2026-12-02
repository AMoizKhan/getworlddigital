import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import {
  buildFallbackResponse,
  buildSystemInstruction,
  COMPANY_CONTACT,
  type VisitorProfileContext,
} from "@/lib/chatbot/knowledge";
import {
  appendConversationTurnToLead,
  createChatbotLeadRecord,
  findRecentDuplicateLeadId,
  resolveWritableLeadsDir,
} from "@/lib/leads/chatbotLeadsTxt";
import { updateLeadConversationInGoogleSheet } from "@/lib/googleSheets";
import { saveLead } from "@/lib/leads/saveLead";
import { sendLeadNotificationEmails } from "@/lib/email/sendLeadEmail";

function getGeminiApiKey(): string | undefined {
  return (
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    undefined
  );
}

/**
 * Safe non-secret health check endpoint so deployed environments can verify
 * GEMINI_API_KEY, Google Sheets config, and storage mode at GET /api/chat.
 */
export async function GET() {
  const storage = await resolveWritableLeadsDir();
  return NextResponse.json({
    ok: true,
    geminiConfigured: Boolean(getGeminiApiKey()),
    googleSheetsConfigured: Boolean(
      process.env.GOOGLE_SHEET_ID?.trim() &&
        process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
        process.env.GOOGLE_PRIVATE_KEY?.trim()
    ),
    storageMode: storage?.mode ?? "log-only",
  });
}

type HistoryMessage = {
  role: "user" | "assistant";
  text: string;
};

type ChatRequestPayload = {
  mode?: "register" | "chat";
  leadId?: string;
  message?: string;
  history?: HistoryMessage[];
  visitor?: {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
  };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s().-]{7,22}$/;

const GEMINI_MODELS = ["gemini-4-hydrogen", "gemini-2.5-flash"] as const;

function resolveServiceLabel(raw?: string): string {
  const cleaned = raw?.trim() ?? "";
  if (!cleaned) return "";

  const byServiceSlug = services.find((s) => s.slug === cleaned);
  if (byServiceSlug) return byServiceSlug.title;

  const byServiceTitle = services.find(
    (s) => s.title.toLowerCase() === cleaned.toLowerCase()
  );
  if (byServiceTitle) return byServiceTitle.title;

  const bySolutionSlug = solutions.find((s) => s.slug === cleaned);
  if (bySolutionSlug) return bySolutionSlug.title;

  const bySolutionTitle = solutions.find(
    (s) => s.title.toLowerCase() === cleaned.toLowerCase()
  );
  if (bySolutionTitle) return bySolutionTitle.title;

  if (cleaned === "other") return "Other / Custom Inquiry";
  return cleaned;
}

function isValidPhone(phone: string): boolean {
  if (!PHONE_CHARS_RE.test(phone)) return false;
  const digitCount = phone.replace(/\D/g, "").length;
  return digitCount >= 7 && digitCount <= 15;
}

async function generateGeminiReply(
  apiKey: string,
  message: string,
  history: HistoryMessage[],
  visitor?: VisitorProfileContext
): Promise<string | null> {
  const client = new GoogleGenAI({ apiKey });
  const systemInstruction = buildSystemInstruction(visitor);

  // Gemini generateContent requires conversation contents to start with a "user" turn
  const firstUserIdx = history.findIndex((item) => item.role === "user");
  const normalizedHistory =
    firstUserIdx === -1 ? [] : history.slice(firstUserIdx);

  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  for (const item of normalizedHistory) {
    const role = item.role === "assistant" ? "model" : "user";
    const prev = contents[contents.length - 1];
    if (prev && prev.role === role) {
      prev.parts.push({ text: item.text });
    } else {
      contents.push({ role, parts: [{ text: item.text }] });
    }
  }

  const last = contents[contents.length - 1];
  if (last && last.role === "user") {
    last.parts.push({ text: message });
  } else {
    contents.push({ role: "user", parts: [{ text: message }] });
  }

  for (const model of GEMINI_MODELS) {
    try {
      const response = await client.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          temperature: 0.35,
          maxOutputTokens: 600,
          thinkingConfig: { thinkingBudget: 0 },
        },
      });

      const text = response.text?.trim();
      if (text) return text;
    } catch (err) {
      console.error(
        `[api/chat] Gemini model ${model} failed:`,
        err instanceof Error ? err.message : err
      );
    }
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestPayload;

    // ------------------------------------------------------------------
    // 1. VISITOR ONBOARDING / LEAD REGISTRATION (saves to chatbot_leads.txt + Excel)
    // ------------------------------------------------------------------
    if (body.mode === "register") {
      const visitor = body.visitor ?? {};
      const name = visitor.name?.trim() ?? "";
      const email = visitor.email?.trim() ?? "";
      const phone = visitor.phone?.trim() ?? "";
      const serviceLabel = resolveServiceLabel(visitor.service);

      const fieldErrors: Record<string, string> = {};
      if (name.length < 2 || name.length > 100) {
        fieldErrors.name = "Please enter your full name (at least 2 characters).";
      }
      if (!EMAIL_RE.test(email) || email.length > 150) {
        fieldErrors.email = "Please enter a valid email address.";
      }
      if (!isValidPhone(phone)) {
        fieldErrors.phone =
          "Please enter a valid phone number (7–15 digits, e.g. +1 713 555 0199).";
      }
      if (!serviceLabel) {
        fieldErrors.service = "Please select the service you are interested in.";
      }

      if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please fix the highlighted fields to start chatting.",
            fieldErrors,
          },
          { status: 400 }
        );
      }

      const firstName = name.split(/\s+/)[0];
      const welcomeReply = `Hi ${firstName}! I'm Maya, your AI Assistant here at Get World Digital—so glad you reached out. I see you're looking into **${serviceLabel}**. Tell me a little about what you're hoping to automate or build, and I'll help point you in the right direction!`;

      // Prevent duplicate submissions for identical visitor details within dedup window
      const existingLeadId = findRecentDuplicateLeadId(
        email,
        phone,
        serviceLabel
      );

      if (existingLeadId) {
        return NextResponse.json({
          ok: true,
          mode: "register",
          leadId: existingLeadId,
          duplicatePrevented: true,
          visitor: {
            name,
            email,
            phone,
            service: serviceLabel,
          },
          reply: welcomeReply,
        });
      }

      // Persist to Excel / Google Sheets (generates leadId) AND structured chatbot_leads.txt
      const saved = await saveLead({
        name,
        email,
        phone,
        service: serviceLabel,
        problemSummary: `Chatbot inquiry started for ${serviceLabel}`,
        source: "ai-chatbot",
      });

      const txtResult = await createChatbotLeadRecord({
        leadId: saved.leadId,
        name,
        email,
        phone,
        service: serviceLabel,
        initialBotGreeting: welcomeReply,
      });

      const emailResult = await sendLeadNotificationEmails({
        leadId: saved.leadId,
        timestamp: saved.timestamp,
        name,
        email,
        phone,
        service: serviceLabel,
        message: `New visitor started an AI Chatbot conversation regarding ${serviceLabel}.`,
        source: "ai-chatbot",
      });

      return NextResponse.json({
        ok: true,
        mode: "register",
        leadId: saved.leadId,
        duplicatePrevented: false,
        savedToTxt: txtResult.saved,
        storageMode: txtResult.storageMode,
        savedToExcel: saved.savedToExcel,
        savedToGoogleSheets: saved.savedToGoogleSheets,
        emailSent: emailResult.adminEmailSent,
        visitor: {
          name,
          email,
          phone,
          service: serviceLabel,
        },
        reply: welcomeReply,
      });
    }

    // ------------------------------------------------------------------
    // 2. CONVERSATIONAL AI CHAT (grounded in website + appends full history to chatbot_leads.txt)
    // ------------------------------------------------------------------
    const message = body.message?.trim() ?? "";
    if (!message) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message before sending." },
        { status: 400 }
      );
    }
    if (message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Message is too long (maximum 2,000 characters)." },
        { status: 400 }
      );
    }

    const history: HistoryMessage[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (m): m is HistoryMessage =>
              (m?.role === "user" || m?.role === "assistant") &&
              typeof m?.text === "string" &&
              m.text.trim().length > 0
          )
          .slice(-20)
      : [];

    const visitorContext: VisitorProfileContext | undefined = body.visitor
      ? {
          name: body.visitor.name?.trim(),
          email: body.visitor.email?.trim(),
          phone: body.visitor.phone?.trim(),
          service: resolveServiceLabel(body.visitor.service),
        }
      : undefined;

    const apiKey = getGeminiApiKey();
    let replyText: string | null = null;
    let mode: "gemini" | "fallback" = "fallback";

    if (apiKey) {
      replyText = await generateGeminiReply(
        apiKey,
        message,
        history,
        visitorContext
      );
      if (replyText) {
        mode = "gemini";
      }
    }

    if (!replyText) {
      replyText = buildFallbackResponse(message, visitorContext);
      mode = "fallback";
    }

    // Persist this conversation turn under the visitor's record in chatbot_leads.txt AND Google Sheets
    let historySaved = false;
    let sheetUpdated = false;
    if (body.leadId?.trim()) {
      try {
        historySaved = await appendConversationTurnToLead(
          body.leadId,
          {
            user: message,
            bot: replyText,
          },
          visitorContext
        );
      } catch (err) {
        console.error(
          "[api/chat] Failed to append conversation turn to chatbot_leads.txt:",
          err instanceof Error ? err.message : err
        );
      }

      try {
        const recentUserLines = [
          ...history.filter((m) => m.role === "user").map((m) => m.text.trim()),
          message,
        ].slice(-5);
        const summary = `Chat (${recentUserLines.length} msg): ${recentUserLines.join(" | ")}`;
        sheetUpdated = await updateLeadConversationInGoogleSheet(
          body.leadId,
          summary
        );
      } catch (err) {
        console.error(
          "[api/chat] Failed to update Google Sheet row with conversation:",
          err instanceof Error ? err.message : err
        );
      }
    }

    return NextResponse.json({
      ok: true,
      mode,
      reply: replyText,
      historySaved,
      sheetUpdated,
    });
  } catch (err) {
    console.error("[api/chat] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: `I'm having trouble connecting right now. Please try again or reach us at ${COMPANY_CONTACT.email} / ${COMPANY_CONTACT.phone}.`,
      },
      { status: 500 }
    );
  }
}
