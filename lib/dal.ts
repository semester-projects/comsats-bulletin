import { headers } from "next/headers";
import { ensureDbReady } from "@/db";
import { auth } from "@/lib/auth";

export interface SessionUserDTO {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  regNo: string | null;
  role: string;
}

/**
 * Server-only Data Access Layer (DAL) helper.
 * Always verifies the active session directly against Better Auth
 * rather than relying solely on middleware (CVE-2025-29927 defense-in-depth).
 */
export async function getCurrentUser(): Promise<SessionUserDTO | null> {
  await ensureDbReady();
  const h = await headers();
  const result = await auth.api.getSession({ headers: h });
  if (!result?.user) return null;

  const u = result.user as typeof result.user & { regNo?: string | null; role?: string };
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    emailVerified: Boolean(u.emailVerified),
    regNo: u.regNo ?? null,
    role: u.role ?? "student",
  };
}
