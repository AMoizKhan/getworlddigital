import fs from "node:fs/promises";
import path from "node:path";
import ExcelJS from "exceljs";
import { JWT } from "google-auth-library";
import { resolveWritableLeadsDir } from "./chatbotLeadsTxt";

export type LeadRecordInput = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  problemSummary: string;
  source: "ai-chatbot" | "contact-page" | "home-banner";
};

export type SavedLeadResult = {
  leadId: string;
  timestamp: string;
  savedToExcel: boolean;
  savedToGoogleSheets: boolean;
  excelPath?: string;
  warnings: string[];
};

const EXCEL_DIR = path.join(process.cwd(), "data");
export const EXCEL_FILE_PATH = path.join(EXCEL_DIR, "customer-leads.xlsx");
const EXCEL_FILE_NAME = "customer-leads.xlsx";
const SHEET_NAME = "Leads";

export async function getActiveExcelFilePath(): Promise<string> {
  const target = await resolveWritableLeadsDir();
  return target ? path.join(target.dir, EXCEL_FILE_NAME) : EXCEL_FILE_PATH;
}

const HEADERS = [
  "Lead ID",
  "Timestamp (UTC)",
  "Full Name",
  "Email",
  "Phone / WhatsApp",
  "Company",
  "Service Interest",
  "Customer Query / Problem",
  "Source",
];

// Serialize local Excel file writes to avoid concurrent write corruption
let excelWriteQueue: Promise<void> = Promise.resolve();

function generateLeadId(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `GWD-${stamp}-${rand}`;
}

async function appendToLocalExcel(rowValues: string[]): Promise<string> {
  const target = await resolveWritableLeadsDir();
  if (!target) {
    throw new Error("No writable directory available for Excel file.");
  }
  const filePath = path.join(target.dir, EXCEL_FILE_NAME);

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Get World Digital AI Assistant";
  workbook.created = new Date();

  let fileExists = false;
  try {
    await fs.access(filePath);
    fileExists = true;
  } catch {
    fileExists = false;
  }

  let sheet: ExcelJS.Worksheet;

  if (fileExists) {
    await workbook.xlsx.readFile(filePath);
    sheet =
      workbook.getWorksheet(SHEET_NAME) ??
      workbook.worksheets[0] ??
      workbook.addWorksheet(SHEET_NAME);
  } else {
    sheet = workbook.addWorksheet(SHEET_NAME, {
      views: [{ state: "frozen", ySplit: 1 }],
    });

    const headerRow = sheet.addRow(HEADERS);
    headerRow.height = 28;
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF071A38" }, // Deep Midnight Navy brand header
      };
      cell.alignment = { vertical: "middle", horizontal: "left" };
      cell.border = {
        bottom: { style: "medium", color: { argb: "FFF57C00" } }, // Brand orange accent underline
      };
    });

    sheet.columns = [
      { width: 18 },
      { width: 24 },
      { width: 22 },
      { width: 28 },
      { width: 18 },
      { width: 20 },
      { width: 28 },
      { width: 48 },
      { width: 16 },
    ];

    sheet.autoFilter = "A1:I1";
  }

  const newRow = sheet.addRow(rowValues);
  newRow.alignment = { vertical: "top", wrapText: true };
  if (newRow.number % 2 === 1) {
    newRow.eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF6F9FF" },
      };
    });
  }

  await workbook.xlsx.writeFile(filePath);
  return filePath;
}

async function appendToGoogleSheets(rowValues: string[]): Promise<boolean> {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKeyRaw = process.env.GOOGLE_PRIVATE_KEY?.trim();

  if (!spreadsheetId || !clientEmail || !privateKeyRaw) {
    return false;
  }

  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const auth = new JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const { token } = await auth.getAccessToken();
  if (!token) {
    throw new Error("Unable to acquire Google Sheets access token.");
  }

  const baseUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values`;
  const authHeaders = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Ensure header row exists if sheet is empty
  const headerRange = encodeURIComponent(`${SHEET_NAME}!A1:I1`);
  const existingRes = await fetch(`${baseUrl}/${headerRange}`, {
    headers: authHeaders,
  });

  if (existingRes.ok) {
    const existingData = (await existingRes.json()) as { values?: string[][] };
    if (!existingData.values || existingData.values.length === 0) {
      await fetch(`${baseUrl}/${headerRange}?valueInputOption=RAW`, {
        method: "PUT",
        headers: authHeaders,
        body: JSON.stringify({ values: [HEADERS] }),
      });
    }
  }

  const appendRange = encodeURIComponent(`${SHEET_NAME}!A:I`);
  const appendRes = await fetch(
    `${baseUrl}/${appendRange}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ values: [rowValues] }),
    }
  );

  if (!appendRes.ok) {
    throw new Error(`Google Sheets API responded with ${appendRes.status}`);
  }

  return true;
}

export async function saveLead(input: LeadRecordInput): Promise<SavedLeadResult> {
  const leadId = generateLeadId();
  const timestamp = new Date().toISOString();

  const rowValues = [
    leadId,
    timestamp,
    input.name.trim(),
    input.email.trim(),
    input.phone?.trim() || "—",
    input.company?.trim() || "—",
    input.service.trim() || "General Inquiry",
    input.problemSummary.trim() || "—",
    input.source,
  ];

  const warnings: string[] = [];
  let savedToGoogleSheets = false;
  let savedToExcel = false;

  // 1. Try Google Sheets if configured
  try {
    savedToGoogleSheets = await appendToGoogleSheets(rowValues);
  } catch (err) {
    warnings.push(
      `Google Sheets sync skipped: ${err instanceof Error ? err.message : "unknown error"}`
    );
  }

  // 2. Write to local/tmp Excel workbook — queued safely
  let excelPath: string | undefined;
  try {
    await (excelWriteQueue = excelWriteQueue
      .catch(() => undefined)
      .then(async () => {
        excelPath = await appendToLocalExcel(rowValues);
      }));
    savedToExcel = true;
  } catch (err) {
    // On read-only serverless filesystems (e.g., Vercel), local disk write may fail gracefully if Google Sheets succeeded
    warnings.push(
      `Local Excel write skipped: ${err instanceof Error ? err.message : "read-only filesystem"}`
    );
  }

  return {
    leadId,
    timestamp,
    savedToExcel,
    savedToGoogleSheets,
    excelPath: savedToExcel ? excelPath : undefined,
    warnings,
  };
}
