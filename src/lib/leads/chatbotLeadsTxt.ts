import fs from "node:fs/promises";
import path from "node:path";

export const CHATBOT_LEADS_DIR = path.join(process.cwd(), "data");
export const CHATBOT_LEADS_TXT_PATH = path.join(
  CHATBOT_LEADS_DIR,
  "chatbot_leads.txt"
);

const RECORD_SEPARATOR =
  "============================================================";

export type ChatbotLeadTxtInput = {
  leadId: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  initialBotGreeting?: string;
};

export type ConversationTurn = {
  user: string;
  bot: string;
};

// Serialize all writes to chatbot_leads.txt so concurrent visitors never corrupt records
let txtWriteQueue: Promise<void> = Promise.resolve();

// Short in-memory deduplication map to prevent accidental double submissions
const recentLeadSignatures = new Map<
  string,
  { leadId: string; createdAt: number }
>();
const DEDUP_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function sanitizeLine(value: string): string {
  return value.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
}

function formatDateTime(date: Date): { dateStr: string; timeStr: string } {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();

  const rawHours = date.getHours();
  const ampm = rawHours >= 12 ? "PM" : "AM";
  const hours12 = rawHours % 12 || 12;
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return {
    dateStr: `${dd}-${mm}-${yyyy}`,
    timeStr: `${hours12}:${minutes} ${ampm}`,
  };
}

function makeLeadSignature(email: string, phone: string, service: string): string {
  return `${email.trim().toLowerCase()}|${phone.replace(/\D/g, "")}|${service.trim().toLowerCase()}`;
}

/**
 * Checks if this exact visitor + service was already submitted within the deduplication window.
 * If so, returns the existing leadId instead of creating a duplicate record.
 */
export function findRecentDuplicateLeadId(
  email: string,
  phone: string,
  service: string
): string | undefined {
  const now = Date.now();
  // Clean expired entries
  for (const [sig, entry] of recentLeadSignatures.entries()) {
    if (now - entry.createdAt > DEDUP_WINDOW_MS) {
      recentLeadSignatures.delete(sig);
    }
  }

  const key = makeLeadSignature(email, phone, service);
  return recentLeadSignatures.get(key)?.leadId;
}

/**
 * Appends a new visitor record to data/chatbot_leads.txt without overwriting existing leads.
 */
export async function createChatbotLeadRecord(
  input: ChatbotLeadTxtInput
): Promise<void> {
  const now = new Date();
  const { dateStr, timeStr } = formatDateTime(now);

  const lines = [
    RECORD_SEPARATOR,
    "NEW WEBSITE LEAD",
    `Lead ID: ${sanitizeLine(input.leadId)}`,
    `Name: ${sanitizeLine(input.name)}`,
    `Email: ${sanitizeLine(input.email)}`,
    `Phone: ${sanitizeLine(input.phone)}`,
    `Interested Service: ${sanitizeLine(input.service)}`,
    `Date: ${dateStr}`,
    `Time: ${timeStr}`,
    "Conversation History:",
  ];

  if (input.initialBotGreeting) {
    lines.push(`Bot: ${sanitizeLine(input.initialBotGreeting)}`);
  }

  lines.push(RECORD_SEPARATOR, "");

  const block = `${lines.join("\n")}\n`;

  recentLeadSignatures.set(
    makeLeadSignature(input.email, input.phone, input.service),
    { leadId: input.leadId, createdAt: Date.now() }
  );

  await (txtWriteQueue = txtWriteQueue
    .catch(() => undefined)
    .then(async () => {
      await fs.mkdir(CHATBOT_LEADS_DIR, { recursive: true });
      await fs.appendFile(CHATBOT_LEADS_TXT_PATH, block, "utf8");
    }));
}

/**
 * Appends a User + Bot conversation turn to the specific visitor's existing record
 * inside data/chatbot_leads.txt while preserving every other visitor record intact.
 */
export async function appendConversationTurnToLead(
  leadId: string,
  turn: ConversationTurn
): Promise<boolean> {
  const cleanLeadId = sanitizeLine(leadId);
  if (!cleanLeadId) return false;

  const userLine = `User: ${sanitizeLine(turn.user)}`;
  const botLine = `Bot: ${sanitizeLine(turn.bot)}`;

  let updated = false;

  await (txtWriteQueue = txtWriteQueue
    .catch(() => undefined)
    .then(async () => {
      let content = "";
      try {
        content = await fs.readFile(CHATBOT_LEADS_TXT_PATH, "utf8");
      } catch {
        return;
      }

      const marker = `Lead ID: ${cleanLeadId}\n`;
      const markerIdx = content.indexOf(marker);
      if (markerIdx === -1) return;

      const closingSepIdx = content.indexOf(
        `\n${RECORD_SEPARATOR}`,
        markerIdx + marker.length
      );
      if (closingSepIdx === -1) return;

      const insertion = `\n${userLine}\n${botLine}`;
      const nextContent =
        content.slice(0, closingSepIdx) +
        insertion +
        content.slice(closingSepIdx);

      await fs.writeFile(CHATBOT_LEADS_TXT_PATH, nextContent, "utf8");
      updated = true;
    }));

  return updated;
}
