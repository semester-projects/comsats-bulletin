import { NextResponse } from "next/server";
import { listRsvps } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    scope: "admin-audit",
    totalRsvps: listRsvps().length,
    records: listRsvps(),
  });
}
