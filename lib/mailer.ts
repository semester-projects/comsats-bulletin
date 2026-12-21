import { logEvent } from "@/lib/logger";

interface MailPayload {
  to: string;
  subject: string;
  text: string;
  html: string;
  actionUrl?: string;
}

const globalMail = globalThis as unknown as {
  __lastDevMail?: Map<string, { subject: string; actionUrl?: string; sentAt: string }>;
};
if (!globalMail.__lastDevMail) {
  globalMail.__lastDevMail = new Map();
}

export function getLastDevMail(email: string) {
  return globalMail.__lastDevMail?.get(email.toLowerCase()) ?? null;
}

export async function sendMail(payload: MailPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim() || "COMSATS Bulletin <no-reply@comsats-bulletin.vercel.app>";

  globalMail.__lastDevMail?.set(payload.to.toLowerCase(), {
    subject: payload.subject,
    actionUrl: payload.actionUrl,
    sentAt: new Date().toISOString(),
  });

  if (!apiKey) {
    logEvent("info", "mailer.dev_preview", {
      to: payload.to,
      subject: payload.subject,
      actionUrl: payload.actionUrl,
    });
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [payload.to],
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
    }),
  });

  if (!res.ok) {
    logEvent("error", "mailer.resend_failed", { status: res.status, to: payload.to });
    throw new Error("Email delivery failed");
  }

  logEvent("info", "mailer.sent", { to: payload.to, subject: payload.subject });
}
