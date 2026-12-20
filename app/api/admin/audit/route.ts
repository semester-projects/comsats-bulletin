import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { apiError } from "@/lib/api-errors";
import { getAllEvents, listRsvps } from "@/lib/data";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return apiError(401, "Unauthorized: valid organizer session or bearer token required.");
  }

  const events = getAllEvents();
  const records = listRsvps();

  return NextResponse.json(
    {
      ok: true,
      scope: "admin-audit",
      totalEvents: events.length,
      totalRsvps: records.length,
      events,
      records,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
