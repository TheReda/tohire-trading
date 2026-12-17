import { createHash } from "node:crypto";

const endpoint = "https://api.resend.com/emails";
const recipient = "contact@tohiretrading.com";
const sender = "TOHIRE Trading Morocco <site@forms.tohiretrading.com>";

type Enquiry = { replyTo: string; subject: string; text: string; html: string };
export class ContactResendError extends Error {
  constructor(readonly status: number) {
    super("Resend did not confirm acceptance");
    this.name = "ContactResendError";
  }
}
export async function sendContactViaResend(
  key: string,
  enquiry: Enquiry,
  request: typeof fetch = fetch,
  now: number = Date.now(),
): Promise<string> {
  const payload = JSON.stringify({
    from: sender,
    to: [recipient],
    reply_to: enquiry.replyTo,
    subject: enquiry.subject,
    text: enquiry.text,
    html: enquiry.html,
  });
  const digest = createHash("sha256").update(`${Math.floor(now / 60_000)}:${payload}`).digest("hex");
  const response = await request(endpoint, {
    method: "POST",
    headers: {
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
      "idempotency-key": `tohire-contact/${digest}`,
    },
    body: payload,
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new ContactResendError(response.status);
  const data: unknown = await response.json().catch(() => null);
  if (!data || typeof data !== "object" || !("id" in data) || typeof data.id !== "string" || !data.id.trim()) {
    throw new ContactResendError(response.status);
  }
  return data.id;
}
