"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { IconShield } from "@/components/Icons";
import type { CampusEvent, RsvpRecord } from "@/lib/data";

interface AuditPayload {
  totalEvents: number;
  totalRsvps: number;
  events: CampusEvent[];
  records: RsvpRecord[];
}

export default function AdminDesk() {
  const [token, setToken] = useState("");
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [audit, setAudit] = useState<AuditPayload | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadAudit = useCallback(async () => {
    const res = await fetch("/api/admin/audit", { cache: "no-store" });
    if (res.status === 401) {
      setAuthenticated(false);
      setAudit(null);
      return;
    }
    if (!res.ok) {
      setError("Failed to load organizer audit data.");
      return;
    }
    const data = await res.json();
    setAuthenticated(true);
    setAudit(data);
  }, []);

  useEffect(() => {
    void loadAudit();
  }, [loadAudit]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }
      setToken("");
      await loadAudit();
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setAudit(null);
  }

  async function handleDeleteEvent(id: string) {
    setError("");
    const res = await fetch(`/api/events/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not delete event.");
      return;
    }
    await loadAudit();
  }

  if (authenticated === null) {
    return <p className="text-[14px] text-[var(--color-ink-muted)] py-6">Checking organizer session...</p>;
  }

  if (!authenticated) {
    return (
      <section className="max-w-[460px] py-4">
        <div className="flex items-center gap-2 text-[var(--color-accent)] text-[13px] font-medium">
          <IconShield className="w-4 h-4" />
          <span>HttpOnly signed session</span>
        </div>
        <h2 className="mt-2 font-display text-[28px] font-medium text-[var(--color-ink)]">
          Organizer authentication
        </h2>
        <p className="mt-1.5 text-[14px] text-[var(--color-ink-secondary)]">
          Enter the server-configured organizer token to inspect registrations, export attendee CSVs,
          or retire listings.
        </p>

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label htmlFor="adminToken" className="block text-[13px] font-medium">
              Organizer token
            </label>
            <input
              id="adminToken"
              type="password"
              required
              autoComplete="current-password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter BULLETIN_ADMIN_TOKEN"
              className="mt-1.5 field-input font-mono-tab"
            />
          </div>

          {error && (
            <p role="alert" className="text-[13px] text-[var(--color-accent)] font-medium">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? "Verifying..." : "Sign in to desk"}
          </button>
        </form>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b hairline">
        <div className="flex flex-wrap items-center gap-6 font-mono-tab text-[13px]">
          <span>
            <strong className="text-[var(--color-ink)]">{audit?.totalEvents ?? 0}</strong> active events
          </span>
          <span>
            <strong className="text-[var(--color-ink)]">{audit?.totalRsvps ?? 0}</strong> recorded RSVPs
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a href="/api/admin/export" className="btn-quiet !py-2 !px-3.5 text-[13px]">
            Export RSVPs (CSV)
          </a>
          <Link href="/submit" className="btn-primary !py-2 !px-3.5 text-[13px]">
            Publish event
          </Link>
          <button type="button" onClick={handleLogout} className="btn-quiet !py-2 !px-3.5 text-[13px]">
            Sign out
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[13px] text-[var(--color-accent)] font-medium">
          {error}
        </p>
      )}

      <section>
        <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)] mb-3">
          Published events
        </h2>
        <div className="overflow-x-auto border hairline rounded-[6px] bg-[var(--color-surface)]">
          <table className="w-full text-left text-[13px] border-collapse">
            <thead>
              <tr className="border-b hairline text-[var(--color-ink-muted)]">
                <th className="py-2.5 px-3 font-medium">Event</th>
                <th className="py-2.5 px-3 font-medium">Date</th>
                <th className="py-2.5 px-3 font-medium">Seats</th>
                <th className="py-2.5 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)]">
              {(audit?.events ?? []).map((ev) => (
                <tr key={ev.id}>
                  <td className="py-2.5 px-3 font-medium text-[var(--color-ink)]">
                    <Link href={`/events/${ev.id}`} className="hover:text-[var(--color-accent)]">
                      {ev.title}
                    </Link>
                  </td>
                  <td className="py-2.5 px-3 font-mono-tab text-[var(--color-ink-secondary)]">{ev.date}</td>
                  <td className="py-2.5 px-3 font-mono-tab text-[var(--color-ink-secondary)]">
                    {ev.registered} / {ev.seats}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(ev.id)}
                      className="text-[12px] font-medium text-[var(--color-accent)] hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)] mb-3">
          RSVP audit log
        </h2>
        {audit && audit.records.length === 0 ? (
          <p className="text-[14px] text-[var(--color-ink-secondary)]">
            No student registrations have been submitted yet.
          </p>
        ) : (
          <div className="overflow-x-auto border hairline rounded-[6px] bg-[var(--color-surface)]">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b hairline text-[var(--color-ink-muted)]">
                  <th className="py-2.5 px-3 font-medium">Student</th>
                  <th className="py-2.5 px-3 font-medium">Reg No</th>
                  <th className="py-2.5 px-3 font-medium">Event ID</th>
                  <th className="py-2.5 px-3 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-rule)]">
                {(audit?.records ?? []).map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-2.5 px-3 font-medium">{rec.studentName}</td>
                    <td className="py-2.5 px-3 font-mono-tab">{rec.regNo}</td>
                    <td className="py-2.5 px-3 font-mono-tab text-[var(--color-ink-secondary)]">{rec.eventId}</td>
                    <td className="py-2.5 px-3 font-mono-tab text-[var(--color-ink-muted)]">
                      {rec.createdAt.slice(0, 19).replace("T", " ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
