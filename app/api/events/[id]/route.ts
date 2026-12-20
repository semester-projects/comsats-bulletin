import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { apiError } from "@/lib/api-errors";
import { deleteEventById, getEventById } from "@/lib/data";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const event = getEventById(id);
  if (!event) return apiError(404, "Event not found.");
  return NextResponse.json({ ok: true, event }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!isAdminRequest(request)) {
    return apiError(401, "Unauthorized: organizer privileges required to remove events.");
  }

  const { id } = await context.params;
  const deleted = deleteEventById(id);
  if (!deleted) {
    return apiError(404, "Event not found.");
  }

  return NextResponse.json(
    { ok: true, deletedId: id },
    { headers: { "Cache-Control": "no-store" } },
  );
}
