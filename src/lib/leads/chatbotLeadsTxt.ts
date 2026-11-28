import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const PRIMARY_DIR = process.env.LEADS_DATA_DIR?.trim()
  ? path.resolve(process.env.LEADS_DATA_DIR.trim())
  : path.join(process.cwd(), "data");

const FALLBACK_TMP_DIR = path.join(os.tmpdir(), "gwd-leads");
const FILE_NAME = "chatbot_leads.txt";

export const CHATBOT_LEADS_DIR = PRIMARY_DIR;
export const CHATBOT_LEADS_TXT_PATH = path.join(PRIMARY_DIR, FILE_NAME);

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

export type TxtSaveResult = {
  saved: boolean;
  storageMode: "persistent-disk" | "serverless-tmp" | "log-only";
  filePath?: string;
  warning?: string;
};

// Serialize all writes to chatbot_leads.txt so concurrent visitors never corrupt records
let txtWriteQueue: Promise<void> = Promise.resolve();

// Cache which writable directory succeeded (avoids probing on every request)
let resolvedStorage: {
  dir: string;
  mode: "persistent-disk" | "serverless-tmp";
} | null = null;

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

export async function resolveWritableLeadsDir(): Promise<{
  dir: string;
  mode: "persistent-disk" | "serverless-tmp";
} | null> {
  if (resolvedStorage) return resolvedStorage;

  // 1. Try primary persistent directory (works locally, on VPS, Docker, Node servers)
  try {
    await fs.mkdir(PRIMARY_DIR, { recursive: true });
    const probe = path.join(PRIMARY_DIR, `.write-test-${process.pid}`);
    await fs.writeFile(probe, "", "utf8");
    await fs.rm(probe, { force: true });
    resolvedStorage = { dir: PRIMARY_DIR, mode: "persistent-disk" };
    return resolvedStorage;
  } catch {
    // Expected on read-only serverless filesystems (Vercel, Netlify, AWS Lambda)
  }

  // 2. Fallback to OS temporary directory (/tmp/gwd-leads) which is writable on serverless hosts
  try {
    await fs.mkdir(FALLBACK_TMP_DIR, { recursive: true });
    resolvedStorage = { dir: FALLBACK_TMP_DIR, mode: "serverless-tmp" };
    return resolvedStorage;
  } catch {
    return null;
  }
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
  for (const [sig, entry] of recentLeadSignatures.entries()) {
    if (now - entry.createdAt > DEDUP_WINDOW_MS) {
      recentLeadSignatures.delete(sig);
    }
  }

  const key = makeLeadSignature(email, phone, service);
  return recentLeadSignatures.get(key)?.leadId;
}

/**
 * Appends a new visitor record to chatbot_leads.txt without overwriting existing leads.
 * Safely falls back to /tmp on read-only serverless hosts (Vercel/Netlify) and never throws 500.
 */
export async function createChatbotLeadRecord(
  input: ChatbotLeadTxtInput
): Promise<TxtSaveResult> {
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

  // Always emit a structured server log so leads are visible in Vercel/host logs even on serverless
  console.info(
    "[NEW_WEBSITE_LEAD]",
    JSON.stringify({
      leadId: input.leadId,
      name: sanitizeLine(input.name),
      email: sanitizeLine(input.email),
      phone: sanitizeLine(input.phone),
      service: sanitizeLine(input.service),
      date: dateStr,
      time: timeStr,
    })
  );

  let result: TxtSaveResult = {
    saved: false,
    storageMode: "log-only",
  };

  await (txtWriteQueue = txtWriteQueue
    .catch(() => undefined)
    .then(async () => {
      try {
        const target = await resolveWritableLeadsDir();
        if (!target) {
          result = {
            saved: false,
            storageMode: "log-only",
            warning: "No writable filesystem directory available.",
          };
          return;
        }

        const filePath = path.join(target.dir, FILE_NAME);
        await fs.appendFile(filePath, block, "utf8");
        result = {
          saved: true,
          storageMode: target.mode,
          filePath,
        };
      } catch (err) {
        result = {
          saved: false,
          storageMode: "log-only",
          warning: err instanceof Error ? err.message : "Failed to write lead file",
        };
      }
    }));

  return result;
}

/**
 * Appends a User + Bot conversation turn to the specific visitor's existing record
 * inside chatbot_leads.txt while preserving every other visitor record intact.
 */
export async function appendConversationTurnToLead(
  leadId: string,
  turn: ConversationTurn,
  visitorFallback?: {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
  }
): Promise<boolean> {
  const cleanLeadId = sanitizeLine(leadId);
  if (!cleanLeadId) return false;

  const userLine = `User: ${sanitizeLine(turn.user)}`;
  const botLine = `Bot: ${sanitizeLine(turn.bot)}`;

  console.info(
    "[CHATBOT_TURN]",
    JSON.stringify({
      leadId: cleanLeadId,
      user: sanitizeLine(turn.user),
      bot: sanitizeLine(turn.bot),
    })
  );

  let updated = false;

  await (txtWriteQueue = txtWriteQueue
    .catch(() => undefined)
    .then(async () => {
      try {
        const target = await resolveWritableLeadsDir();
        if (!target) return;

        const filePath = path.join(target.dir, FILE_NAME);
        let content = "";
        try {
          content = await fs.readFile(filePath, "utf8");
        } catch {
          content = "";
        }

        const marker = `Lead ID: ${cleanLeadId}\n`;
        const markerIdx = content.indexOf(marker);

        if (markerIdx === -1) {
          // On serverless cold starts, a follow-up turn may hit a fresh instance;
          // recreate the record header so conversation history is still captured cleanly.
          if (visitorFallback?.name && visitorFallback?.email) {
            const { dateStr, timeStr } = formatDateTime(new Date());
            const freshBlock = [
              RECORD_SEPARATOR,
              "NEW WEBSITE LEAD",
              `Lead ID: ${cleanLeadId}`,
              `Name: ${sanitizeLine(visitorFallback.name)}`,
              `Email: ${sanitizeLine(visitorFallback.email)}`,
              `Phone: ${sanitizeLine(visitorFallback.phone || "—")}`,
              `Interested Service: ${sanitizeLine(visitorFallback.service || "General Inquiry")}`,
              `Date: ${dateStr}`,
              `Time: ${timeStr}`,
              "Conversation History:",
              userLine,
              botLine,
              RECORD_SEPARATOR,
              "",
            ].join("\n") + "\n";

            await fs.appendFile(filePath, freshBlock, "utf8");
            updated = true;
          }
          return;
        }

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

        await fs.writeFile(filePath, nextContent, "utf8");
        updated = true;
      } catch {
        updated = false;
      }
    }));

  return updated;
}
