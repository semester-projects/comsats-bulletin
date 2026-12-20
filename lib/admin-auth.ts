import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "cb_admin_session";
const SESSION_TTL_MS = 4 * 60 * 60 * 1000;

function getSecret(): string | null {
  const token = process.env.BULLETIN_ADMIN_TOKEN?.trim();
  return token && token.length >= 8 ? token : null;
}

export function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminToken(provided: string): boolean {
  const expected = getSecret();
  if (!expected || !provided) return false;
  return safeCompare(provided.trim(), expected);
}

export function signAdminSession(): string | null {
  const secret = getSecret();
  if (!secret) return null;
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = `admin.${exp}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionCookie(cookieValue: string | undefined): boolean {
  const secret = getSecret();
  if (!secret || !cookieValue) return false;
  const parts = cookieValue.split(".");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(`${parts[0]}.${parts[1]}`)
    .digest("hex");
  return safeCompare(parts[2], expectedSig);
}

export function extractCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function isAdminRequest(request: Request): boolean {
  const authHeader = request.headers.get("authorization") ?? "";
  if (authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (verifyAdminToken(token)) return true;
  }
  const cookieVal = extractCookie(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
  return verifyAdminSessionCookie(cookieVal);
}
