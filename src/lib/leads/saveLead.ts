import fs from "node:fs/promises";
import path from "node:path";
import ExcelJS from "exceljs";
import {
  appendLeadToGoogleSheet,
  getGoogleSheetsConfigStatus,
} from "@/lib/googleSheets";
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

async function appendToGoogleSheets(
  leadId: string,
  timestamp: string,
  input: LeadRecordInput
): Promise<boolean> {
  const status = getGoogleSheetsConfigStatus();
  if (!status.hasEmail || !status.hasPrivateKey || !status.hasSheetId) {
    return false;
  }

  await appendLeadToGoogleSheet({
    leadId,
    timestamp,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || "—",
    company: input.company?.trim() || "—",
    service: input.service.trim() || "General Inquiry",
    message: input.problemSummary.trim() || "—",
    source: input.source,
  });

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
    savedToGoogleSheets = await appendToGoogleSheets(leadId, timestamp, input);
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
