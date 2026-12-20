import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { apiError } from "@/lib/api-errors";
import { listRsvps } from "@/lib/data";
import { escapeCsvCell } from "@/lib/sanitize";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return apiError(401, "Unauthorized: organizer session required to export CSV.");
  }

  const rows = listRsvps();
  const header = ["RSVP ID", "Event ID", "Student Name", "Registration Number", "Note", "Created At"];
  const lines = [
    header.map(escapeCsvCell).join(","),
    ...rows.map((r) =>
      [r.id, r.eventId, r.studentName, r.regNo, r.note, r.createdAt].map(escapeCsvCell).join(","),
    ),
  ];

  return new NextResponse(lines.join("\r\n") + "\r\n", {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="comsats-bulletin-rsvps.csv"',
      "Cache-Control": "no-store",
    },
  });
}
