import { NextResponse } from "next/server";
import { apiError, parseJsonBody } from "@/lib/api-errors";
import { createEvent, getAllEvents, getServerEdition } from "@/lib/data";
import { checkRateLimit } from "@/lib/rate-limit";
import { createEventSchema } from "@/lib/validation";

export async function GET() {
  const events = getAllEvents();
  const edition = getServerEdition();

  return NextResponse.json(
    {
      ok: true,
      source: "COMSATS Bulletin API",
      edition,
      count: events.length,
      events,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";
  const rate = checkRateLimit(`events:create:${clientIp}`, 6, 60_000);

  if (!rate.allowed) {
    return apiError(429, "Too many event submissions. Please wait a minute.", {
      headers: { "Retry-After": String(rate.retryAfterSeconds) },
    });
  }

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = createEventSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return apiError(400, "Event submission contains invalid fields.", {
      issues: parsed.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }

  const event = createEvent(parsed.data);
  return NextResponse.json(
    { ok: true, event },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rate.remaining),
      },
    },
  );
}
