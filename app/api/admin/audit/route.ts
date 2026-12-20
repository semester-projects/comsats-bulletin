import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { listRsvps } from "@/lib/data";

function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const expectedToken = process.env.BULLETIN_ADMIN_TOKEN;
  const authHeader = request.headers.get("authorization") ?? "";
  const providedToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  if (!expectedToken || !providedToken || !tokensMatch(providedToken, expectedToken)) {
    return NextResponse.json(
      { error: "Unauthorized: valid admin bearer token required." },
      { status: 401 },
    );
  }

  return NextResponse.json({
    scope: "admin-audit",
    totalRsvps: listRsvps().length,
    records: listRsvps(),
  });
}
