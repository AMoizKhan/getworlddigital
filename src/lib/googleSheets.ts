import {
  auth as googleAuth,
  sheets as googleSheets,
} from "googleapis/build/src/apis/sheets";

export type SheetLeadRow = {
  leadId: string;
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  source: string;
};

export type SheetAppendResult = {
  sheetName: string;
  updatedRange?: string;
};

export const SHEET_HEADERS = [
  "Lead ID",
  "Timestamp (UTC)",
  "Full Name",
  "Email",
  "Phone",
  "Company",
  "Service Interest",
  "Project Details",
  "Source",
] as const;

export function getGoogleSheetsConfigStatus() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim() ?? "";
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() ?? "";

  return {
    hasEmail: email.length > 0,
    hasPrivateKey:
      privateKey.includes("BEGIN PRIVATE KEY") &&
      privateKey.includes("END PRIVATE KEY"),
    hasSheetId: sheetId.length > 0 && !sheetId.startsWith("YOUR_"),
  };
}

function normalizePrivateKey(rawKey: string): string {
  // Handle both escaped `\n` strings (Vercel / .env.local) and quoted keys safely
  return rawKey
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\n/g, "\n");
}

function getSheetsClient() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKeyRaw = process.env.GOOGLE_PRIVATE_KEY?.trim();
  const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();

  if (!clientEmail || !privateKeyRaw) {
    throw new Error(
      "Google Service Account credentials are not configured on the server."
    );
  }

  if (!spreadsheetId || spreadsheetId.startsWith("YOUR_")) {
    throw new Error(
      "GOOGLE_SHEET_ID is not configured yet. Add your Google Spreadsheet ID in .env.local and Vercel Environment Variables."
    );
  }

  const privateKey = normalizePrivateKey(privateKeyRaw);

  const auth = new googleAuth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = googleSheets({ version: "v4", auth });

  return { sheets, spreadsheetId };
}

function escapeSheetTitle(title: string): string {
  // Sheet names containing spaces or punctuation must be single-quoted in A1 notation
  if (/^[A-Za-z0-9_]+$/.test(title)) {
    return title;
  }
  return `'${title.replace(/'/g, "''")}'`;
}

export async function appendLeadToGoogleSheet(
  lead: SheetLeadRow
): Promise<SheetAppendResult> {
  const { sheets, spreadsheetId } = getSheetsClient();

  // Resolve target tab automatically: explicit env var -> "Leads" if present -> first tab (e.g. "Sheet1")
  let targetTab = process.env.GOOGLE_SHEET_TAB_NAME?.trim() || "";
  if (!targetTab) {
    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: "sheets.properties.title",
    });
    const titles = (meta.data.sheets ?? [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t));

    targetTab = titles.includes("Leads") ? "Leads" : titles[0] || "Sheet1";
  }

  const safeTab = escapeSheetTitle(targetTab);

  // Auto-create header row if row 1 is empty
  const headerRange = `${safeTab}!A1:I1`;
  const existingHeader = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
  });

  if (
    !existingHeader.data.values ||
    existingHeader.data.values.length === 0 ||
    existingHeader.data.values[0].length === 0
  ) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: "RAW",
      requestBody: {
        values: [[...SHEET_HEADERS]],
      },
    });
  }

  const rowValues = [
    lead.leadId,
    lead.timestamp,
    lead.name,
    lead.email,
    lead.phone || "—",
    lead.company || "—",
    lead.service,
    lead.message || "—",
    lead.source,
  ];

  // Use RAW so values like "+1 713 555 0199" are stored verbatim and never parsed as formulas
  const appendResponse = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${safeTab}!A:I`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [rowValues],
    },
  });

  return {
    sheetName: targetTab,
    updatedRange: appendResponse.data.updates?.updatedRange ?? undefined,
  };
}

/**
 * Updates Column H (Project Details / Conversation Summary) for an existing leadId
 * in Google Sheets so chatbot conversations stay synced in real time.
 */
export async function updateLeadConversationInGoogleSheet(
  leadId: string,
  conversationSummary: string
): Promise<boolean> {
  const status = getGoogleSheetsConfigStatus();
  if (!status.hasEmail || !status.hasPrivateKey || !status.hasSheetId) {
    return false;
  }

  const { sheets, spreadsheetId } = getSheetsClient();

  let targetTab = process.env.GOOGLE_SHEET_TAB_NAME?.trim() || "";
  if (!targetTab) {
    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: "sheets.properties.title",
    });
    const titles = (meta.data.sheets ?? [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t));
    targetTab = titles.includes("Leads") ? "Leads" : titles[0] || "Sheet1";
  }

  const safeTab = escapeSheetTitle(targetTab);
  const idColumnRes = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${safeTab}!A:A`,
  });

  const rows = idColumnRes.data.values ?? [];
  const rowIndex = rows.findIndex(
    (row) => typeof row[0] === "string" && row[0].trim() === leadId.trim()
  );

  if (rowIndex === -1) {
    return false;
  }

  const sheetRowNumber = rowIndex + 1;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${safeTab}!H${sheetRowNumber}`,
    valueInputOption: "RAW",
    requestBody: {
      values: [[conversationSummary.slice(0, 2000)]],
    },
  });

  return true;
}
