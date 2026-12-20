import { NextResponse } from "next/server";
import { getAllEvents, getServerEdition } from "@/lib/data";

export async function GET() {
  const events = getAllEvents();
  const edition = getServerEdition();
  const hasAdminSecret = Boolean(process.env.BULLETIN_ADMIN_TOKEN);

  return NextResponse.json({
    source: "COMSATS Bulletin API",
    edition,
    adminConfigured: hasAdminSecret,
    count: events.length,
    events,
  });
}
