import { NextResponse } from "next/server";
import { apiError, parseJsonBody } from "@/lib/api-errors";
import { addRsvp, listRsvps } from "@/lib/data";
import { checkRateLimit } from "@/lib/rate-limit";
import { rsvpSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId") ?? undefined;
  return NextResponse.json(
    { ok: true, rsvps: listRsvps(eventId) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";
  const rate = checkRateLimit(`rsvp:${clientIp}`, 5, 60_000);

  if (!rate.allowed) {
    return apiError(429, "Too many RSVP requests. Please wait before trying again.", {
      headers: {
        "Retry-After": String(rate.retryAfterSeconds),
        "X-RateLimit-Remaining": "0",
      },
    });
  }

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = rsvpSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return apiError(400, "Please correct the highlighted fields.", {
      issues: parsed.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }

  const saved = addRsvp(parsed.data);
  if (!saved.ok) {
    const status = saved.code === "NOT_FOUND" ? 404 : 409;
    return apiError(status, saved.message);
  }

  return NextResponse.json(
    { ok: true, record: saved.record, seatsRemaining: saved.seatsRemaining },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rate.remaining),
      },
    },
  );
}
