import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-errors";
import { getEventById } from "@/lib/data";
import { buildEventIcs } from "@/lib/ics";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const event = getEventById(id);
  if (!event) {
    return apiError(404, "Event not found.");
  }

  const ics = buildEventIcs(event);
  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.id}.ics"`,
      "Cache-Control": "no-store",
    },
  });
}
