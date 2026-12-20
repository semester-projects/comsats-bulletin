import assert from "node:assert/strict";
import test from "node:test";
import { escapeCsvCell, sanitizePlainText } from "../lib/sanitize.ts";
import { checkRateLimit } from "../lib/rate-limit.ts";
import { buildEventIcs } from "../lib/ics.ts";
import { createEventSchema, rsvpSchema } from "../lib/validation.ts";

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

test("rsvpSchema validates COMSATS registration format and rejects bad input", () => {
  const ok = rsvpSchema.safeParse({
    eventId: "cs-app-router-clinic-2026",
    studentName: "Hafiz Muhammad Noor",
    regNo: "sp24-bcs-031",
    note: "Bringing laptop",
  });
  assert.equal(ok.success, true);
  if (ok.success) assert.equal(ok.data.regNo, "SP24-BCS-031");

  const bad = rsvpSchema.safeParse({
    eventId: "",
    studentName: "A",
    regNo: "NOT-VALID",
  });
  assert.equal(bad.success, false);
});

test("createEventSchema validates seats range and date format", () => {
  const bad = createEventSchema.safeParse({
    title: "Short",
    category: "Workshop",
    society: "ACM",
    date: "11-04-2026",
    time: "14:00",
    venue: "Lab 3",
    seats: 2,
    speaker: "Dr. Ali",
    summary: "Too short",
    details: "Too short",
  });
  assert.equal(bad.success, false);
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
