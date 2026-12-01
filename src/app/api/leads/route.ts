import { NextResponse } from "next/server";
import { services } from "@/data/services";
import {
  getSmtpConfigStatus,
  sendLeadNotificationEmails,
} from "@/lib/email/sendLeadEmail";
import {
  appendLeadToGoogleSheet,
  getGoogleSheetsConfigStatus,
} from "@/lib/googleSheets";

type LeadRequestPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  message?: unknown;
  source?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s().-]{7,20}$/;

function asCleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function generateLeadId(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `GWD-${stamp}-${rand}`;
}

export async function GET() {
  const status = getGoogleSheetsConfigStatus();
  const smtp = getSmtpConfigStatus();
  const ready = status.hasEmail && status.hasPrivateKey && status.hasSheetId;
  const smtpReady = smtp.hasHost && smtp.hasUser && smtp.hasPassword;

  return NextResponse.json(
    {
      ok: true,
      endpoint: "/api/leads",
      googleSheetsReady: ready,
      smtpReady,
      configured: status,
      smtp: {
        hasHost: smtp.hasHost,
        port: smtp.port,
        hasUser: smtp.hasUser,
        hasPassword: smtp.hasPassword,
        recipientCount: smtp.recipientCount,
      },
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  let rawBody: LeadRequestPayload;

  try {
    rawBody = (await request.json()) as LeadRequestPayload;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const name = asCleanString(rawBody.name, 120);
  const email = asCleanString(rawBody.email, 254).toLowerCase();
  const phone = asCleanString(rawBody.phone, 30);
  const company = asCleanString(rawBody.company, 120);
  const service = asCleanString(rawBody.service, 120);
  const message = asCleanString(rawBody.message, 3000);
  const source = asCleanString(rawBody.source, 40) || "contact-page";
  const isQuickBanner = source === "home-banner";

  // Server-side field validation
  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (phone && !PHONE_RE.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }

  if (!service) {
    fieldErrors.service = "Please select a service you are interested in.";
  }

  if (!isQuickBanner && message.length < 10) {
    fieldErrors.message =
      "Please tell us a bit more about your project (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const config = getGoogleSheetsConfigStatus();
  if (!config.hasEmail || !config.hasPrivateKey || !config.hasSheetId) {
    const missing: string[] = [];
    if (!config.hasEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
    if (!config.hasPrivateKey) missing.push("GOOGLE_PRIVATE_KEY");
    if (!config.hasSheetId) missing.push("GOOGLE_SHEET_ID");

    console.error("[/api/leads] Missing Google Sheets configuration:", missing);

    return NextResponse.json(
      {
        ok: false,
        error:
          "Lead storage is not fully configured on the server yet. Please contact us directly at info@getworlddigital.com.",
      },
      { status: 503 }
    );
  }

  const serviceLabel =
    services.find((item) => item.slug === service)?.title ??
    (service === "other" || service === "custom"
      ? "Other / Custom Solution"
      : service);

  const leadId = generateLeadId();
  const timestamp = new Date().toISOString();

  const leadPayload = {
    leadId,
    timestamp,
    name,
    email,
    phone,
    company,
    service: serviceLabel,
    message:
      message || "Quick consultation request submitted from the home banner.",
    source,
  };

  try {
    const result = await appendLeadToGoogleSheet(leadPayload);

    // Send branded company notification (to BOTH info@getworlddigital.com & junaidbusinessconsultant@gmail.com)
    // plus client auto-confirmation via SMTP
    const emailResult = await sendLeadNotificationEmails(leadPayload);

    return NextResponse.json(
      {
        ok: true,
        leadId,
        sheetName: result.sheetName,
        updatedRange: result.updatedRange,
        emailSent: emailResult.adminEmailSent,
        clientConfirmationSent: emailResult.clientEmailSent,
        message:
          "Your inquiry has been received and saved. Our team will respond within one business day.",
      },
      { status: 201 }
    );
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown Google Sheets error";
    console.error("[/api/leads] Failed to append lead to Google Sheets:", detail);

    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your inquiry right now. Please try again shortly or email info@getworlddigital.com.",
      },
      { status: 500 }
    );
  }
}
