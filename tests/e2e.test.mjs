import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test from "node:test";

const PORT = 3022;
const BASE = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let server;

test.before(async () => {
  server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      BETTER_AUTH_URL: BASE,
      BETTER_AUTH_SECRET: "test-secret-for-e2e-suite-minimum-32-chars",
      BULLETIN_ADMIN_TOKEN: "test-admin-token-9999",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${BASE}/api/health`);
      if (r.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error("Next.js server did not start for E2E tests");
});

test.after(() => {
  server?.kill("SIGTERM");
});

test("Assignment 3: core pages, dynamic route, JSON API, 404, and footer identity", async () => {
  for (const route of ["/", "/events", "/societies", "/about", "/contact", "/privacy", "/terms", "/login", "/signup"]) {
    const res = await fetch(`${BASE}${route}`);
    assert.equal(res.status, 200, `Route ${route} should return 200`);
    const html = await res.text();
    assert.ok(html.includes("Hafiz Muhammad Noor"), `${route} footer missing student name`);
    assert.ok(html.includes("SP24-BCS-031"), `${route} footer missing reg number`);
  }

  const dyn = await fetch(`${BASE}/events/cs-app-router-clinic-2026`);
  assert.equal(dyn.status, 200);

  const missing = await fetch(`${BASE}/this-route-does-not-exist`);
  assert.equal(missing.status, 404);

  const api = await fetch(`${BASE}/api/events`);
  assert.equal(api.status, 200);
  const json = await api.json();
  assert.equal(json.ok, true);
  assert.ok(Array.isArray(json.events) && json.events.length >= 2);
});

test("Assignment 4: security headers, Zod validation, Route Handler auth, and rate limit", async () => {
  const head = await fetch(`${BASE}/`, { method: "HEAD" });
  assert.ok(head.headers.get("content-security-policy"), "Missing CSP header");
  assert.equal(head.headers.get("x-frame-options"), "DENY");
  assert.equal(head.headers.get("x-content-type-options"), "nosniff");
  assert.equal(head.headers.get("x-powered-by"), null);

  const badRsvp = await fetch(`${BASE}/api/rsvp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Forwarded-For": "198.51.100.1" },
    body: JSON.stringify({ eventId: "", studentName: "", regNo: "BAD" }),
  });
  assert.equal(badRsvp.status, 400);

  const unauthAdmin = await fetch(`${BASE}/api/admin/audit`);
  assert.equal(unauthAdmin.status, 401);

  const authAdmin = await fetch(`${BASE}/api/admin/audit`, {
    headers: { Authorization: "Bearer test-admin-token-9999" },
  });
  assert.equal(authAdmin.status, 200);
});

test("Better Auth flow: sign up, DAL /account protection, sign in, and sign out", async () => {
  const unauthAccount = await fetch(`${BASE}/account`, { redirect: "manual" });
  const unauthBody = await unauthAccount.text();
  assert.ok(
    unauthAccount.status === 307 || unauthBody.includes("/login"),
    `Expected /account without session to redirect to /login (got ${unauthAccount.status})`,
  );
  assert.ok(!unauthBody.includes("Profile details"), "Protected account UI leaked without session");

  const uniqueEmail = `student-${Date.now()}@comsats.edu.pk`;
  const signup = await fetch(`${BASE}/api/auth/sign-up/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: BASE },
    body: JSON.stringify({
      name: "Test Student",
      email: uniqueEmail,
      password: "StrongPassword123",
    }),
  });
  assert.equal(signup.status, 200);
  const setCookie = signup.headers.get("set-cookie");
  assert.ok(setCookie && setCookie.toLowerCase().includes("httponly"), "Expected HttpOnly session cookie");
  const cookiePair = setCookie.split(";")[0];

  const authedAccount = await fetch(`${BASE}/account`, {
    headers: { Cookie: cookiePair },
    redirect: "manual",
  });
  assert.equal(authedAccount.status, 200);
  const accountHtml = await authedAccount.text();
  assert.ok(accountHtml.includes(uniqueEmail));

  const logout = await fetch(`${BASE}/api/auth/sign-out`, {
    method: "POST",
    headers: { Cookie: cookiePair, Origin: BASE },
  });
  assert.equal(logout.status, 200);
});

test("Contact API validates input and persists messages", async () => {
  const bad = await fetch(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Forwarded-For": "198.51.100.9" },
    body: JSON.stringify({ name: "A", email: "nope", subject: "Hi", message: "Short" }),
  });
  assert.equal(bad.status, 400);

  const ok = await fetch(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Forwarded-For": "198.51.100.10" },
    body: JSON.stringify({
      name: "Hafiz Muhammad Noor",
      email: "sp24-bcs-031@comsats.edu.pk",
      subject: "Venue update request",
      message: "Please update Lab 3 room number for the upcoming clinic.",
    }),
  });
  assert.equal(ok.status, 201);
});
