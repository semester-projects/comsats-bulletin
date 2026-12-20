import { NextResponse } from "next/server";
import { getAllEvents, getServerEdition, getStoreMode, listRsvps } from "@/lib/data";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      edition: getServerEdition(),
      store: getStoreMode(),
      events: getAllEvents().length,
      rsvps: listRsvps().length,
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
