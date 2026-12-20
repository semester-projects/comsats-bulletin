import { NextResponse } from "next/server";
import { addRsvp, listRsvps } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId") ?? undefined;
  return NextResponse.json({ rsvps: listRsvps(eventId) });
}

export async function POST(request: Request) {
  const body = await request.json();
  const record = addRsvp({
    eventId: String(body.eventId ?? ""),
    studentName: String(body.studentName ?? ""),
    regNo: String(body.regNo ?? ""),
    note: String(body.note ?? ""),
  });
  return NextResponse.json({ ok: true, record }, { status: 201 });
}
