import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-errors";
import { removeRsvpById } from "@/lib/data";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!id || !id.startsWith("rsvp-")) {
    return apiError(400, "Invalid RSVP identifier.");
  }

  const removed = removeRsvpById(id);
  if (!removed.ok) {
    return apiError(404, "RSVP record not found.");
  }

  return NextResponse.json(
    { ok: true, removedId: id, eventId: removed.eventId },
    { headers: { "Cache-Control": "no-store" } },
  );
}
