import fs from "node:fs/promises";
import { NextResponse } from "next/server";
import { getActiveExcelFilePath } from "@/lib/leads/saveLead";

export async function GET(request: Request) {
  const configuredSecret = process.env.LEADS_EXPORT_SECRET?.trim();
  const isProd = process.env.NODE_ENV === "production";

  if (isProd && !configuredSecret) {
    return NextResponse.json(
      {
        ok: false,
        error: "LEADS_EXPORT_SECRET must be configured in production to export leads.",
      },
      { status: 503 }
    );
  }

  if (configuredSecret) {
    const url = new URL(request.url);
    const providedSecret =
      request.headers.get("x-export-secret")?.trim() ||
      url.searchParams.get("token")?.trim() ||
      "";

    if (providedSecret !== configuredSecret) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized export request." },
        { status: 401 }
      );
    }
  }

  try {
    const filePath = await getActiveExcelFilePath();
    const fileBuffer = await fs.readFile(filePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="getworlddigital-leads.xlsx"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "No Excel sheet exists yet. Submit a chat lead or contact inquiry first to generate data/customer-leads.xlsx.",
      },
      { status: 404 }
    );
  }
}
