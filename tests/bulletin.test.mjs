import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import { escapeCsvCell, sanitizePlainText } from "../lib/sanitize.ts";
import { checkRateLimit } from "../lib/rate-limit.ts";
import { buildEventIcs } from "../lib/ics.ts";
import { safeCompare, signAdminSession, verifyAdminSessionCookie } from "../lib/admin-auth.ts";

test("sanitizePlainText strips HTML angle brackets and control chars", () => {
  assert.equal(sanitizePlainText("  <script>alert(1)</script>\nHello  "), "scriptalert(1)/script Hello");
});

test("escapeCsvCell neutralizes spreadsheet formula injection", () => {
  assert.equal(escapeCsvCell("=CMD|' /C calc'!A0"), `"'=CMD|' /C calc'!A0"`);
  assert.equal(escapeCsvCell("Normal Name"), `"Normal Name"`);
});

test("checkRateLimit allows up to limit and blocks subsequent requests", () => {
  const key = `test-bucket-${Date.now()}`;
  for (let i = 0; i < 3; i++) {
    assert.equal(checkRateLimit(key, 3, 60_000).allowed, true);
  }
  const blocked = checkRateLimit(key, 3, 60_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
});

test("COMSATS registration regex validates SP/FA format", () => {
  const regSchema = z.string().trim().regex(/^(SP|FA)\d{2}-[A-Z]{2,4}-\d{3}$/i);
  assert.equal(regSchema.safeParse("SP24-BCS-031").success, true);
  assert.equal(regSchema.safeParse("fa23-bse-045").success, true);
  assert.equal(regSchema.safeParse("INVALID-ID").success, false);
});

test("HMAC admin session signing and verification", () => {
  process.env.BULLETIN_ADMIN_TOKEN = "test-secret-token-9999";
  const cookie = signAdminSession();
  assert.ok(cookie);
  assert.equal(verifyAdminSessionCookie(cookie), true);
  assert.equal(verifyAdminSessionCookie(`${cookie}tampered`), false);
  assert.equal(safeCompare("abc", "abc"), true);
  assert.equal(safeCompare("abc", "abcd"), false);
});

test("buildEventIcs emits valid VCALENDAR payload", () => {
  const ics = buildEventIcs({
    id: "test-event",
    title: "Test Clinic",
    category: "Workshop",
    society: "ACM COMSATS",
    date: "2026-11-04",
    time: "14:00 – 16:00",
    venue: "CS Block, Lab 3",
    seats: 40,
    registered: 10,
    speaker: "Dr. Qureshi",
    summary: "Summary text",
    details: "Details text",
    featured: false,
  });
  assert.ok(ics.includes("BEGIN:VCALENDAR"));
  assert.ok(ics.includes("DTSTART;TZID=Asia/Karachi:20261104T140000"));
  assert.ok(ics.includes("END:VCALENDAR"));
});
