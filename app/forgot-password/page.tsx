"use client";

import { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      await fetch("/api/auth/request-password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          redirectTo: "/reset-password",
        }),
      });
      // Non-enumerating confirmation message
      setStatus("sent");
      setMessage(
        "If an account exists for that email address, a password reset link has been sent.",
      );
    } catch {
      setStatus("error");
      setMessage("Network error while requesting a password reset.");
    }
  }

  return (
    <AuthShell
      sectionLabel="Account Recovery"
      headline="Reset your password"
      deck="Enter the email address associated with your account and we will send a single-use recovery link."
      notes={[
        "For privacy, we always show a generic confirmation regardless of whether an email is registered.",
        "Reset tokens expire automatically and invalidate existing recovery links.",
      ]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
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
          <label htmlFor="forgot-email" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Email address
          </label>
          <input
            id="forgot-email"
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
          {status === "sending" ? "Sending reset link..." : "Send reset link"}
        </button>

        <p className="pt-3 border-t hairline text-[13px] text-[var(--color-ink-secondary)]">
          Remembered it?{" "}
          <Link href="/login" className="font-medium text-[var(--color-ink)] underline hover:text-[var(--color-accent)]">
            Return to sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
