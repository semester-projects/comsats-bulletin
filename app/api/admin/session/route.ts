import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  isAdminRequest,
  signAdminSession,
  verifyAdminToken,
} from "@/lib/admin-auth";
import { apiError, parseJsonBody } from "@/lib/api-errors";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  return NextResponse.json(
    { ok: true, authenticated: isAdminRequest(request) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const rate = checkRateLimit(`admin:login:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return apiError(429, "Too many sign-in attempts. Wait before retrying.", {
      headers: { "Retry-After": String(rate.retryAfterSeconds) },
    });
  }

  const parsed = await parseJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const token =
    typeof (parsed.data as { token?: unknown })?.token === "string"
      ? (parsed.data as { token: string }).token
      : "";

  if (!verifyAdminToken(token)) {
    return apiError(401, "Invalid organizer token.");
  }

  const signed = signAdminSession();
  if (!signed) {
    return apiError(503, "Admin authentication is not configured on this server.");
  }

  const res = NextResponse.json(
    { ok: true, authenticated: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  res.cookies.set(ADMIN_COOKIE_NAME, signed, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 4 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json(
    { ok: true, authenticated: false },
    { headers: { "Cache-Control": "no-store" } },
  );
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
