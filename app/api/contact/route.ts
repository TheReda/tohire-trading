import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { ContactResendError, sendContactViaResend } from "../../../lib/contact-resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  website_reference: z.string().max(500).optional().default(""),
  source: z.enum(["contact", "quote"]).optional().default("contact"),
  intent: z.enum(["buy", "sell", "other"]).optional().default("other"),
  name: z.string().trim().max(120).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().max(254).email(),
  phone: z.string().trim().max(80).optional().default(""),
  country: z.string().trim().max(100).optional().default(""),
  material: z.string().trim().max(160).optional().default(""),
  grade: z.string().trim().max(160).optional().default(""),
  qty: z.string().trim().max(100).optional().default(""),
  incoterm: z.string().trim().max(25).optional().default(""),
  port: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(1).max(3000),
});

function htmlEscape(s: string) {
  return s.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]!));
}

function renderHtml(title: string, body: string) {
  return `<!doctype html><html><head><meta charset="utf-8"/></head><body style="font-family:Inter,Arial,system-ui,sans-serif;background:#0b0f14;color:#e5eef9;padding:24px">
  <div style="max-width:720px;margin:0 auto;background:#0f1520;border:1px solid rgba(255,255,255,.08);border-radius:16px">
    <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.08);font-weight:600">${htmlEscape(title)}</div>
    <div style="padding:20px;font-size:14px;line-height:1.6">${body}</div>
  </div>
</body></html>`;
}

export async function POST(req: Request) {
  try {
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
    const data = parsed.data;
    const quote = data.source === "quote";
    if (quote ? data.intent !== "buy" || !data.grade || !data.qty || !data.port : !data.name) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Drop unsolicited browser-origin submissions and simple form bots.
    const origin = req.headers.get("origin");
    if ((quote && !origin) || (origin && origin !== new URL(req.url).origin)) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }
    if (data.website_reference.trim()) return NextResponse.json({ ok: true });

    const subject = quote ? "[TOHIRE website] Quote request" : `[TOHIRE website] ${data.intent.toUpperCase()} enquiry`;

    const lines = (quote ? [
      "New quote request from the buyer desk",
      `Work email: ${data.email}`,
      ...(data.company ? [`Company: ${data.company}`] : []),
      "",
      data.message,
    ] : [
      `Enquiry: ${data.intent}`,
      `Name: ${data.name}`,
      `Company: ${data.company}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Country: ${data.country}`,
      `Material: ${data.material}`,
      `Grade: ${data.grade}`,
      `Quantity: ${data.qty}`,
      `Incoterm: ${data.incoterm}`,
      `Port: ${data.port}`,
      `Message: ${data.message}`,
    ]).join("\n");

    const html = renderHtml(quote ? "New quote request" : "New website contact", htmlEscape(lines).replace(/\r?\n/g, "<br/>"));
    if (process.env.CONTACT_MAIL_PROVIDER?.trim().toLowerCase() === "resend") {
      const key = process.env.RESEND_API_KEY?.trim();
      if (!key) {
        console.error("TOHIRE contact: Resend selected but not configured");
        return NextResponse.json({ ok: false }, { status: 503 });
      }
      const id = await sendContactViaResend(key, { replyTo: data.email, subject, text: lines, html });
      console.info("TOHIRE contact: Resend accepted", { id });
      return NextResponse.json({ ok: true });
    }

    // The new quote flow uses only the already configured Resend transport.
    if (quote) return NextResponse.json({ ok: false }, { status: 503 });

    const host = process.env.SMTP_HOST?.trim();
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();
    const port = Number(process.env.SMTP_PORT?.trim() || "587");
    if (!host || !user || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
      console.error("TOHIRE contact: incomplete SMTP configuration");
      return NextResponse.json({ ok: false }, { status: 503 });
    }

    const tr = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });

    const toAddr = process.env.SMTP_TO?.trim() || process.env.MAIL_TO?.trim() || "contact@tohiretrading.com";
    const fromAddr = process.env.SMTP_FROM?.trim() || process.env.MAIL_FROM?.trim() || "TOHIRE TRADING MOROCCO <contact@tohiretrading.com>";

    await tr.sendMail({
      from: fromAddr,
      to: toAddr,
      replyTo: data.email,
      subject,
      text: lines,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ContactResendError) {
      console.error("TOHIRE contact: Resend rejected delivery", { status: error.status });
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    const e = error as { code?: unknown; responseCode?: unknown };
    const code = typeof e.code === "string" && /^[A-Z_]{2,25}$/.test(e.code) ? e.code : "UNKNOWN";
    const responseCode = typeof e.responseCode === "number" ? e.responseCode : undefined;
    console.error("TOHIRE contact: delivery failed", { code, responseCode });
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
