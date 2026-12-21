"use client";

import { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import { sendVerificationEmail } from "@/lib/auth-client";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleResend(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const res = await sendVerificationEmail({
        email: email.trim(),
        callbackURL: "/account",
      });
      if (res.error) {
        setStatus("error");
        setMessage(res.error.message || "Could not send verification email.");
        return;
      }
      setStatus("sent");
      setMessage("If that email matches an unverified account, a fresh verification link has been issued.");
    } catch {
      setStatus("error");
      setMessage("Network error while requesting verification email.");
    }
  }

  return (
    <AuthShell
      sectionLabel="Email Verification"
      headline="Confirm your email address"
      deck="Open the verification link sent when you registered, or request a new link below."
      notes={[
        "Verification tokens expire automatically and can only be used once.",
        "In local development without an SMTP/Resend key, verification links are logged to server stdout.",
      ]}
    >
      <form onSubmit={handleResend} className="space-y-4">
        {message && (
          <div
            role="status"
            className={`px-4 py-3 rounded-[6px] border text-[13px] font-medium ${
              status === "error"
                ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                : "border-[var(--color-ok)] bg-[var(--color-ok-soft)] text-[var(--color-ok)]"
            }`}
          >
            {message}
          </div>
        )}

        <div>
          <label htmlFor="verify-email" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Account email address
          </label>
          <input
            id="verify-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@comsats.edu.pk"
            className="mt-1.5 field-input min-h-[44px]"
          />
        </div>

        <button type="submit" disabled={status === "sending"} className="btn-primary w-full min-h-[44px]">
          {status === "sending" ? "Sending link..." : "Resend verification link"}
        </button>

        <p className="pt-3 border-t hairline text-[13px] text-[var(--color-ink-secondary)]">
          Already verified?{" "}
          <Link href="/login" className="font-medium text-[var(--color-ink)] underline hover:text-[var(--color-accent)]">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
