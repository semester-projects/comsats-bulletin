import { NextResponse } from "next/server";
import { z } from "zod";
import { db, ensureDbReady } from "@/db";
import { contactMessages } from "@/db/schema";
import { apiError, parseJsonBody } from "@/lib/api-errors";
import { logEvent } from "@/lib/logger";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizePlainText } from "@/lib/sanitize";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80).transform(sanitizePlainText),
  email: z.string().trim().email("Enter a valid email address").max(120),
  subject: z.string().trim().min(4, "Subject must be at least 4 characters").max(120).transform(sanitizePlainText),
  message: z.string().trim().min(15, "Message must be at least 15 characters").max(1500).transform(sanitizePlainText),
});

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const rate = checkRateLimit(`contact:${ip}`, 4, 60_000);
  if (!rate.allowed) {
    return apiError(429, "Too many messages sent. Please wait before trying again.", {
      headers: { "Retry-After": String(rate.retryAfterSeconds) },
    });
  }

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  const parsed = contactSchema.safeParse(parsedBody.data);
  if (!parsed.success) {
    return apiError(400, "Please correct the highlighted fields.", {
      issues: parsed.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }

  await ensureDbReady();
  const id = `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const createdAt = new Date().toISOString();

  await db.insert(contactMessages).values({
    id,
    ...parsed.data,
    createdAt,
  });

  logEvent("info", "contact.submitted", { id, subject: parsed.data.subject });

  return NextResponse.json(
    { ok: true, id, createdAt },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
