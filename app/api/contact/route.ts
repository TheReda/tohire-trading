import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  intent: z.enum(["buy", "sell", "other"]).optional().default("other"),
  name: z.string().trim().min(1).max(120),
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

    const tr = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_PORT) === "465",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const toAddr = process.env.MAIL_TO || "contact@tohiretrading.com";
    const fromAddr = process.env.MAIL_FROM || "ToHiRe TRADING MOROCCO <contact@tohiretrading.com>";

    const subject = `[TOHIRE website] ${data.intent.toUpperCase()} enquiry`;

    const lines = [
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
    ].join("\n");

    await tr.sendMail({
      from: fromAddr,
      to: toAddr,
      replyTo: data.email,
      subject,
      text: lines,
      html: renderHtml("New website contact", htmlEscape(lines).replace(/\n/g, "<br/>")),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
