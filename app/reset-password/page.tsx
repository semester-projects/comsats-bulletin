"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import PasswordField from "@/components/PasswordField";

function ResetPasswordInner() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      setStatus("error");
      setMessage("Reset token is missing or expired. Request a new link.");
      return;
    }
    if (newPassword.length < 8) {
      setStatus("error");
      setMessage("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirm) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    setStatus("saving");
    setMessage("");
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword, token }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setStatus("error");
        setMessage(data.message || "Reset token is invalid or expired.");
        return;
      }
      setStatus("done");
      setMessage("Password updated. You can now sign in with your new password.");
    } catch {
      setStatus("error");
      setMessage("Network error while resetting password.");
    }
  }

  return (
    <AuthShell
      sectionLabel="Account Recovery"
      headline="Choose a new password"
      deck="Set a strong password of at least 8 characters to finish recovering your account."
      notes={[
        "Use a unique password stored in your password manager.",
        "If this link has expired, request a fresh one from the forgot-password page.",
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

        {status === "done" ? (
          <Link href="/login" className="btn-primary w-full min-h-[44px]">
            Continue to sign in
          </Link>
        ) : (
          <>
            <PasswordField
              id="reset-new-password"
              name="newPassword"
              label="New password"
              value={newPassword}
              onChange={setNewPassword}
              autoComplete="new-password"
              hint="Minimum 8 characters."
            />
            <PasswordField
              id="reset-confirm-password"
              name="confirmPassword"
              label="Confirm new password"
              value={confirm}
              onChange={setConfirm}
              autoComplete="new-password"
            />
            <button type="submit" disabled={status === "saving"} className="btn-primary w-full min-h-[44px]">
              {status === "saving" ? "Updating password..." : "Update password"}
            </button>
          </>
        )}
      </form>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="py-8 text-[14px] text-[var(--color-ink-muted)]">Loading recovery form...</p>}>
      <ResetPasswordInner />
    </Suspense>
  );
}
