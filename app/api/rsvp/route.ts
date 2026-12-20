import { NextResponse } from "next/server";
import { z } from "zod";
import { addRsvp, getEventById, listRsvps } from "@/lib/data";
import { checkRateLimit } from "@/lib/rate-limit";

const rsvpSchema = z.object({
  eventId: z.string().trim().min(1, "Event ID is required"),
  studentName: z
    .string()
    .trim()
    .min(2, "Student name must be at least 2 characters")
    .max(80, "Student name must be 80 characters or fewer"),
  regNo: z
    .string()
    .trim()
    .regex(
      /^(SP|FA)\d{2}-[A-Z]{2,4}-\d{3}$/i,
      "Registration number must match COMSATS format (e.g. SP24-BCS-031)",
    ),
  note: z
    .string()
    .trim()
    .max(240, "Note must be 240 characters or fewer")
    .optional()
    .default("")
    .transform((val) => val.replace(/[<>]/g, "")),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId") ?? undefined;
  return NextResponse.json({ rsvps: listRsvps(eventId) });
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";
  const rate = checkRateLimit(`rsvp:${clientIp}`, 5, 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many RSVP requests. Please wait before trying again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = rsvpSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  }

  if (!getEventById(parsed.data.eventId)) {
    return NextResponse.json(
      { error: "Referenced event does not exist." },
      { status: 404 },
    );
  }

  const record = addRsvp({
    eventId: parsed.data.eventId,
    studentName: parsed.data.studentName,
    regNo: parsed.data.regNo.toUpperCase(),
    note: parsed.data.note,
  });

  return NextResponse.json(
    { ok: true, record },
    {
      status: 201,
      headers: { "X-RateLimit-Remaining": String(rate.remaining) },
    },
  );
}
