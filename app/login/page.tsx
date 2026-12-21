"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import PasswordField from "@/components/PasswordField";
import { signIn } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const errorRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await signIn.email({ email: email.trim(), password });
      if (res.error) {
        setError(res.error.message || "Email or password did not match an active account.");
        requestAnimationFrame(() => errorRef.current?.focus());
        return;
      }
      router.push("/account");
      router.refresh();
    } catch {
      setError("Network error while signing in. Check your connection and try again.");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      sectionLabel="Reader Access"
      headline="Sign in to COMSATS Bulletin"
      deck="Access your student account to manage event registrations, update your profile, and publish society notices."
      notes={[
        "Sessions use signed HttpOnly cookies with SameSite protection.",
        "Password managers and paste are fully supported.",
        "Forgot your password? Request a time-limited reset link below.",
      ]}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            className="px-4 py-3 rounded-[6px] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[13px] text-[var(--color-accent)] font-medium"
          >
            {error}
          </div>
        )}

        <div>
          <label htmlFor="login-email" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@comsats.edu.pk"
            className="mt-1.5 field-input min-h-[44px]"
          />
        </div>

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between text-[13px]">
          <Link href="/forgot-password" className="text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)] underline">
            Forgot password?
          </Link>
          <Link href="/verify-email" className="text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)] underline">
            Verify email
          </Link>
        </div>

        <button type="submit" disabled={busy} className="btn-primary w-full min-h-[44px]">
          {busy ? "Signing in..." : "Sign in"}
        </button>

        <p className="pt-3 border-t hairline text-[13px] text-[var(--color-ink-secondary)]">
          New to COMSATS Bulletin?{" "}
          <Link href="/signup" className="font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] underline">
            Create a student account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
