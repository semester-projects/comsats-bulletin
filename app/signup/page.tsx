"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import PasswordField from "@/components/PasswordField";
import { signUp } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const errorRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const hasMinLen = password.length >= 8;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!hasMinLen) {
      setError("Password must be at least 8 characters long.");
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }

    setBusy(true);
    try {
      const res = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: "/account",
      });
      if (res.error) {
        setError(res.error.message || "Could not create account.");
        requestAnimationFrame(() => errorRef.current?.focus());
        return;
      }
      router.push("/account?welcome=1");
      router.refresh();
    } catch {
      setError("Network error while creating account. Please try again.");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      sectionLabel="Student Registration"
      headline="Create a reader account"
      deck="Register once to manage campus event RSVPs, receive verification links, and submit notices for your society."
      notes={[
        "Accounts are hashed server-side with salted scrypt via Better Auth.",
        "We send a verification link after sign-up to confirm your email address.",
        "We collect only your name and email. See our Privacy Policy for details.",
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
          <label htmlFor="signup-name" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Full name
          </label>
          <input
            id="signup-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hafiz Muhammad Noor"
            className="mt-1.5 field-input min-h-[44px]"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Email address
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sp24-bcs-031@isbstudent.comsats.edu.pk"
            className="mt-1.5 field-input min-h-[44px]"
          />
        </div>

        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          hint="Use at least 8 characters. Password managers and paste are supported."
        />

        <ul aria-label="Password requirements" className="grid grid-cols-3 gap-2 text-[12px] font-mono-tab">
          <li className={hasMinLen ? "text-[var(--color-ok)] font-medium" : "text-[var(--color-ink-muted)]"}>
            {hasMinLen ? "[ok]" : "[ ]"} 8+ chars
          </li>
          <li className={hasLetter ? "text-[var(--color-ok)] font-medium" : "text-[var(--color-ink-muted)]"}>
            {hasLetter ? "[ok]" : "[ ]"} Letter
          </li>
          <li className={hasNumber ? "text-[var(--color-ok)] font-medium" : "text-[var(--color-ink-muted)]"}>
            {hasNumber ? "[ok]" : "[ ]"} Number
          </li>
        </ul>

        <button type="submit" disabled={busy} className="btn-primary w-full min-h-[44px]">
          {busy ? "Creating account..." : "Create account"}
        </button>

        <p className="text-[12px] text-[var(--color-ink-muted)]">
          By registering you agree to our{" "}
          <Link href="/terms" className="underline hover:text-[var(--color-ink)]">Terms</Link> and{" "}
          <Link href="/privacy" className="underline hover:text-[var(--color-ink)]">Privacy Policy</Link>.
        </p>

        <p className="pt-3 border-t hairline text-[13px] text-[var(--color-ink-secondary)]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
