import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

export type LeadEmailPayload = {
  leadId: string;
  timestamp: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  message: string;
  source: string;
};

export type EmailDispatchResult = {
  attempted: boolean;
  adminEmailSent: boolean;
  clientEmailSent: boolean;
  recipients: string[];
  adminMessageId?: string;
  clientMessageId?: string;
  error?: string;
};

const DEFAULT_RECIPIENTS = [
  "kabdulmoiz087@gmail.com",
  "info@getworlddigital.com",
  "junaidbusinessconsultant@gmail.com",
];

const LOGO_CID = "gwd-logo@getworlddigital.com";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSourceLabel(source: string): string {
  if (source === "home-banner") return "Home Strategy Form";
  if (source === "ai-chatbot") return "AI Chatbot Assistant";
  return "Website Contact Form";
}

function formatReadableDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export function getNotificationRecipients(): string[] {
  const raw = process.env.LEAD_NOTIFICATION_EMAILS?.trim();
  if (!raw) return DEFAULT_RECIPIENTS;
  const parsed = raw
    .split(/[,;]+/)
    .map((item) => item.trim())
    .filter((item) => item.includes("@"));
  return parsed.length > 0 ? parsed : DEFAULT_RECIPIENTS;
}

export function getSmtpConfigStatus() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.getworlddigital.com";
  const port = Number(process.env.SMTP_PORT?.trim() || "465");
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const recipients = getNotificationRecipients();

  return {
    hasHost: host.length > 0,
    port: Number.isFinite(port) ? port : 465,
    hasUser: user.length > 0,
    hasPassword: pass.length > 0,
    recipientCount: recipients.length,
    recipients,
  };
}

function getSiteUrl(): string {
  return (
    process.env.SITE_URL?.trim().replace(/\/+$/, "") ||
    "https://getworlddigital.com"
  );
}

function resolveInlineLogoAttachment() {
  const logoPath = path.join(
    process.cwd(),
    "public",
    "brand",
    "gwd-globe-hd.png"
  );
  if (!fs.existsSync(logoPath)) return null;
  return {
    filename: "gwd-globe-hd.png",
    path: logoPath,
    cid: LOGO_CID,
  };
}

export function buildAdminLeadEmailHtml(
  lead: LeadEmailPayload,
  logoSrc = `cid:${LOGO_CID}`
): string {
  const siteUrl = getSiteUrl();
  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone?.trim() || "Not provided");
  const safeCompany = escapeHtml(lead.company?.trim() || "Not provided");
  const safeService = escapeHtml(lead.service);
  const safeMessage = escapeHtml(lead.message).replace(/\n/g, "<br />");
  const safeSource = escapeHtml(formatSourceLabel(lead.source));
  const safeLeadId = escapeHtml(lead.leadId);
  const safeTime = escapeHtml(formatReadableDate(lead.timestamp));
  const replySubject = encodeURIComponent(
    `Re: Your ${lead.service} inquiry — Get World Digital`
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Website Lead — Get World Digital</title>
</head>
<body style="margin:0;padding:0;background-color:#030a18;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#030a18;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;background-color:#071528;border:1px solid #12355b;border-radius:18px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.45);">
          <!-- Top Electric Blue to Neon Green Accent Strip -->
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#0095ff 0%,#22d3ee 50%,#22c55e 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Branded Header with Logo & Slogan -->
          <tr>
            <td style="background-color:#040d1d;padding:26px 32px;border-bottom:1px solid #12355b;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right:14px;vertical-align:middle;">
                          <img src="${logoSrc}" alt="Get World Digital Logo" width="52" height="52" style="display:block;width:52px;height:52px;border:0;outline:none;text-decoration:none;" />
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:21px;font-weight:800;letter-spacing:-0.02em;line-height:1.15;">
                            <span style="color:#ffffff;">Get World </span><span style="color:#4ade80;">Digital</span>
                          </div>
                          <div style="margin-top:4px;font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#38bdf8;">
                            INNOVATE &middot; AUTOMATE &middot; GROW
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:#0a2742;border:1px solid #0284c7;color:#38bdf8;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
                      New Client Lead
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Intro & Lead Summary Banner -->
          <tr>
            <td style="padding:28px 32px 12px;">
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;line-height:1.3;">
                New Inquiry from ${safeName}
              </h1>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#94a3b8;">
                A prospective client submitted an inquiry on <a href="${siteUrl}" style="color:#38bdf8;text-decoration:none;font-weight:600;">getworlddigital.com</a>. This lead has also been logged automatically to your Google Sheet.
              </p>

              <!-- Meta Pills -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:16px;">
                <tr>
                  <td style="padding-right:8px;padding-bottom:6px;">
                    <span style="display:inline-block;padding:5px 11px;border-radius:8px;background-color:#0d2542;border:1px solid #12355b;color:#38bdf8;font-size:11.5px;font-weight:700;">
                      Ref: ${safeLeadId}
                    </span>
                  </td>
                  <td style="padding-right:8px;padding-bottom:6px;">
                    <span style="display:inline-block;padding:5px 11px;border-radius:8px;background-color:#0a2e25;border:1px solid #16a34a;color:#4ade80;font-size:11.5px;font-weight:700;">
                      ${safeService}
                    </span>
                  </td>
                  <td style="padding-bottom:6px;">
                    <span style="display:inline-block;padding:5px 11px;border-radius:8px;background-color:#0b1e36;border:1px solid #1e3a5f;color:#cbd5e1;font-size:11.5px;font-weight:600;">
                      ${safeSource}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Client Information Table -->
          <tr>
            <td style="padding:14px 32px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0b1d35;border:1px solid #12355b;border-radius:14px;overflow:hidden;">
                <tr>
                  <td colspan="2" style="padding:12px 18px;background-color:#09172b;border-bottom:1px solid #12355b;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;">
                    Client Details
                  </td>
                </tr>
                <tr>
                  <td width="34%" style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:13px;font-weight:600;color:#94a3b8;">Full Name</td>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:14px;font-weight:700;color:#ffffff;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:13px;font-weight:600;color:#94a3b8;">Email Address</td>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:14px;font-weight:600;">
                    <a href="mailto:${safeEmail}" style="color:#38bdf8;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:13px;font-weight:600;color:#94a3b8;">Phone / WhatsApp</td>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:14px;font-weight:600;color:#f1f5f9;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:13px;font-weight:600;color:#94a3b8;">Company</td>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:14px;font-weight:600;color:#f1f5f9;">${safeCompany}</td>
                </tr>
                <tr>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:13px;font-weight:600;color:#94a3b8;">Service Interest</td>
                  <td style="padding:12px 18px;border-bottom:1px solid #12355b;font-size:14px;font-weight:700;color:#4ade80;">${safeService}</td>
                </tr>
                <tr>
                  <td style="padding:12px 18px;font-size:13px;font-weight:600;color:#94a3b8;">Submitted At</td>
                  <td style="padding:12px 18px;font-size:13px;color:#cbd5e1;">${safeTime}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Project Details Box -->
          <tr>
            <td style="padding:14px 32px 20px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0b1d35;border:1px solid #12355b;border-left:4px solid #22c55e;border-radius:12px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#4ade80;margin-bottom:8px;">
                      Project Details / Message
                    </div>
                    <div style="font-size:14px;line-height:1.65;color:#f1f5f9;">
                      ${safeMessage}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Action Buttons -->
          <tr>
            <td style="padding:4px 32px 30px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-right:12px;">
                    <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:linear-gradient(90deg,#0284c7 0%,#0d9488 55%,#16a34a 100%);background-color:#0284c7;color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">
                      Reply to ${safeName} &rarr;
                    </a>
                  </td>
                  <td>
                    <a href="${siteUrl}" style="display:inline-block;padding:12px 20px;border-radius:999px;background-color:#0b1d35;border:1px solid #1e4268;color:#38bdf8;font-size:13.5px;font-weight:600;text-decoration:none;">
                      Visit Website
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Professional Email Signature & Footer -->
          <tr>
            <td style="padding:0 32px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #12355b;padding-top:20px;">
                <tr>
                  <td style="padding-top:18px;vertical-align:top;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right:14px;vertical-align:top;">
                          <img src="${logoSrc}" alt="Get World Digital" width="44" height="44" style="display:block;width:44px;height:44px;border:0;" />
                        </td>
                        <td style="vertical-align:top;border-left:2px solid #22c55e;padding-left:14px;">
                          <div style="font-size:14px;font-weight:800;color:#ffffff;">
                            Maya &amp; The Get World Digital Team
                          </div>
                          <div style="margin-top:2px;font-size:12px;font-weight:600;color:#4ade80;">
                            AI Automation, CRM &amp; Mobile Engineering
                          </div>
                          <div style="margin-top:6px;font-size:12px;color:#94a3b8;line-height:1.5;">
                            Web: <a href="${siteUrl}" style="color:#38bdf8;text-decoration:none;">getworlddigital.com</a>
                            &nbsp;|&nbsp;
                            Email: <a href="mailto:info@getworlddigital.com" style="color:#cbd5e1;text-decoration:none;">info@getworlddigital.com</a>
                            &nbsp;|&nbsp;
                            Tel: <a href="tel:+17136599748" style="color:#cbd5e1;text-decoration:none;">+1 713 659 9748</a>
                          </div>
                          <div style="margin-top:4px;font-size:11px;color:#64748b;">
                            5+ Years Experience &middot; 150+ Projects Delivered &middot;
                            <a href="https://www.linkedin.com/company/get-world-digital" style="color:#38bdf8;text-decoration:none;">LinkedIn</a>
                            &middot;
                            <a href="https://www.facebook.com/getworlddigital" style="color:#4ade80;text-decoration:none;">Facebook</a>
                            &middot;
                            <a href="https://www.instagram.com/getworlddigital?evlk=MXhhZ283M29taHVnZw==" style="color:#38bdf8;text-decoration:none;">Instagram</a>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background-color:#040d1d;padding:16px 32px;border-top:1px solid #12355b;text-align:center;">
              <p style="margin:0;font-size:11px;color:#64748b;">
                Automated lead alert delivered to all Get World Digital notification inboxes &amp; synced live to Google Sheets.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildClientConfirmationEmailHtml(
  lead: LeadEmailPayload,
  logoSrc = `cid:${LOGO_CID}`
): string {
  const siteUrl = getSiteUrl();
  const firstName = escapeHtml(lead.name.split(/\s+/)[0] || lead.name);
  const safeService = escapeHtml(lead.service);
  const safeLeadId = escapeHtml(lead.leadId);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We Received Your Inquiry — Get World Digital</title>
</head>
<body style="margin:0;padding:0;background-color:#030a18;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#030a18;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#071528;border:1px solid #12355b;border-radius:18px;overflow:hidden;">
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#0095ff 0%,#22d3ee 50%,#22c55e 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="background-color:#040d1d;padding:24px 32px;border-bottom:1px solid #12355b;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-right:14px;vertical-align:middle;">
                    <img src="${logoSrc}" alt="Get World Digital Logo" width="48" height="48" style="display:block;width:48px;height:48px;border:0;" />
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-size:20px;font-weight:800;letter-spacing:-0.02em;line-height:1.15;">
                      <span style="color:#ffffff;">Get World </span><span style="color:#4ade80;">Digital</span>
                    </div>
                    <div style="margin-top:4px;font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#38bdf8;">
                      INNOVATE &middot; AUTOMATE &middot; GROW
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:30px 32px;">
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;">
                Thank you for reaching out, ${firstName}!
              </h1>
              <p style="margin:12px 0 0;font-size:14.5px;line-height:1.65;color:#cbd5e1;">
                We have received your inquiry regarding <strong style="color:#4ade80;">${safeService}</strong>. Our Founder &amp; CEO and specialist engineering team are reviewing your brief and will follow up within <strong style="color:#38bdf8;">one business day</strong>.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:20px;background-color:#0b1d35;border:1px solid #12355b;border-radius:12px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;">
                      Inquiry Summary
                    </div>
                    <p style="margin:8px 0 0;font-size:13.5px;color:#f1f5f9;">
                      <strong>Reference ID:</strong> ${safeLeadId}<br />
                      <strong>Selected Service:</strong> ${safeService}
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:22px 0 0;font-size:14px;line-height:1.65;color:#94a3b8;">
                Need an immediate conversation? Call us directly at <a href="tel:+17136599748" style="color:#38bdf8;text-decoration:none;font-weight:600;">+1 713 659 9748</a> or simply reply to this email.
              </p>

              <div style="margin-top:24px;">
                <a href="${siteUrl}/services" style="display:inline-block;padding:12px 24px;border-radius:999px;background:linear-gradient(90deg,#0284c7 0%,#0d9488 55%,#16a34a 100%);background-color:#0284c7;color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">
                  Explore Our AI Services &rarr;
                </a>
              </div>

              <!-- Executive Email Signature -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;border-top:1px solid #12355b;">
                <tr>
                  <td style="padding-top:20px;">
                    <p style="margin:0 0 12px;font-size:13px;color:#94a3b8;">Warm regards,</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right:14px;vertical-align:top;">
                          <img src="${logoSrc}" alt="Get World Digital" width="44" height="44" style="display:block;width:44px;height:44px;border:0;" />
                        </td>
                        <td style="vertical-align:top;border-left:2px solid #22c55e;padding-left:14px;">
                          <div style="font-size:14px;font-weight:800;color:#ffffff;">
                            Maya &amp; The Get World Digital Team
                          </div>
                          <div style="margin-top:2px;font-size:12px;font-weight:600;color:#4ade80;">
                            AI Automation, CRM &amp; Mobile Engineering
                          </div>
                          <div style="margin-top:6px;font-size:12px;color:#94a3b8;line-height:1.5;">
                            <a href="${siteUrl}" style="color:#38bdf8;text-decoration:none;">getworlddigital.com</a>
                            &nbsp;&middot;&nbsp;
                            <a href="mailto:info@getworlddigital.com" style="color:#cbd5e1;text-decoration:none;">info@getworlddigital.com</a>
                            &nbsp;&middot;&nbsp;
                            <a href="tel:+17136599748" style="color:#cbd5e1;text-decoration:none;">+1 713 659 9748</a>
                          </div>
                          <div style="margin-top:4px;font-size:11px;color:#64748b;">
                            INNOVATE &middot; AUTOMATE &middot; GROW &nbsp;|&nbsp;
                            <a href="https://www.linkedin.com/company/get-world-digital" style="color:#38bdf8;text-decoration:none;">LinkedIn</a>
                            &middot;
                            <a href="https://www.facebook.com/getworlddigital" style="color:#4ade80;text-decoration:none;">Facebook</a>
                            &middot;
                            <a href="https://www.instagram.com/getworlddigital?evlk=MXhhZ283M29taHVnZw==" style="color:#38bdf8;text-decoration:none;">Instagram</a>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background-color:#040d1d;padding:18px 32px;border-top:1px solid #12355b;text-align:center;">
              <p style="margin:0;font-size:12px;color:#94a3b8;">
                <a href="${siteUrl}" style="color:#38bdf8;text-decoration:none;font-weight:600;">getworlddigital.com</a>
                &nbsp;&middot;&nbsp; info@getworlddigital.com &nbsp;&middot;&nbsp; +1 713 659 9748
              </p>
              <p style="margin:6px 0 0;font-size:11px;color:#64748b;">
                &copy; ${new Date().getFullYear()} Get World Digital. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendLeadNotificationEmails(
  lead: LeadEmailPayload
): Promise<EmailDispatchResult> {
  const status = getSmtpConfigStatus();
  const recipients = status.recipients;

  if (!status.hasHost || !status.hasUser || !status.hasPassword) {
    return {
      attempted: false,
      adminEmailSent: false,
      clientEmailSent: false,
      recipients,
      error: "SMTP_PASS is not configured in environment variables yet.",
    };
  }

  const host = process.env.SMTP_HOST?.trim() || "smtp.getworlddigital.com";
  const port = status.port;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureEnv === "true"
      ? true
      : secureEnv === "false"
        ? false
        : port === 465;

  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const from =
    process.env.SMTP_FROM?.trim() || `Get World Digital <${user}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 15_000,
  });

  const inlineLogo = resolveInlineLogoAttachment();
  const logoSrc = inlineLogo
    ? `cid:${LOGO_CID}`
    : `${getSiteUrl()}/brand/gwd-globe-hd.png`;
  const attachments = inlineLogo ? [inlineLogo] : [];

  const adminText = [
    `NEW WEBSITE LEAD — Get World Digital (${lead.leadId})`,
    `--------------------------------------------------`,
    `Full Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "Not provided"}`,
    `Company: ${lead.company || "Not provided"}`,
    `Service Interest: ${lead.service}`,
    `Source: ${formatSourceLabel(lead.source)}`,
    `Submitted At: ${formatReadableDate(lead.timestamp)}`,
    ``,
    `Project Details:`,
    lead.message,
    ``,
    `Website: ${getSiteUrl()}`,
  ].join("\n");

  const clientText = [
    `Hi ${lead.name.split(/\s+/)[0] || lead.name},`,
    ``,
    `Thank you for contacting Get World Digital!`,
    `We have received your inquiry regarding ${lead.service} (Reference ID: ${lead.leadId}).`,
    `Our team will review your project brief and follow up within one business day.`,
    ``,
    `Direct Contact: info@getworlddigital.com | +1 713 659 9748`,
    `Website: ${getSiteUrl()}`,
  ].join("\n");

  let adminEmailSent = false;
  let clientEmailSent = false;
  let adminMessageId: string | undefined;
  let clientMessageId: string | undefined;
  let lastError: string | undefined;

  // 1. Send branded lead notification to ALL company notification emails
  try {
    const adminInfo = await transporter.sendMail({
      from,
      to: recipients.join(", "),
      replyTo: `${lead.name} <${lead.email}>`,
      subject: `New Lead: ${lead.name} — ${lead.service} (${lead.leadId})`,
      text: adminText,
      html: buildAdminLeadEmailHtml(lead, logoSrc),
      attachments,
    });
    adminEmailSent = true;
    adminMessageId = adminInfo.messageId;
  } catch (err) {
    lastError = err instanceof Error ? err.message : "Failed to send company email";
    console.error("[SMTP] Failed to send admin notification email:", lastError);
  }

  // 2. Send branded auto-confirmation to the client
  try {
    const clientInfo = await transporter.sendMail({
      from,
      to: lead.email,
      replyTo: "Get World Digital <info@getworlddigital.com>",
      subject: `We received your inquiry — Get World Digital (${lead.leadId})`,
      text: clientText,
      html: buildClientConfirmationEmailHtml(lead, logoSrc),
      attachments,
    });
    clientEmailSent = true;
    clientMessageId = clientInfo.messageId;
  } catch (err) {
    const clientErr =
      err instanceof Error ? err.message : "Failed to send client confirmation";
    console.error("[SMTP] Failed to send client confirmation email:", clientErr);
    if (!lastError) lastError = clientErr;
  }

  return {
    attempted: true,
    adminEmailSent,
    clientEmailSent,
    recipients,
    adminMessageId,
    clientMessageId,
    error: lastError,
  };
}
