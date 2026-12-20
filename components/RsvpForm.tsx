"use client";

import { useState } from "react";
import SeatCapacityBar from "@/components/SeatCapacityBar";

interface RsvpItem {
  id: string;
  studentName: string;
  regNo: string;
  note: string;
  createdAt: string;
}

export default function RsvpForm({
  eventId,
  initialRsvps,
  initialRegistered,
  totalSeats,
}: {
  eventId: string;
  initialRsvps: RsvpItem[];
  initialRegistered: number;
  totalSeats: number;
}) {
  const [studentName, setStudentName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [rsvps, setRsvps] = useState<RsvpItem[]>(initialRsvps);
  const [registered, setRegistered] = useState(initialRegistered);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const isFull = registered >= totalSeats;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId, studentName, regNo, note }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not record RSVP.");
        if (Array.isArray(data.issues)) {
          const map: Record<string, string> = {};
          for (const issue of data.issues) {
            if (issue.field && !map[issue.field]) map[issue.field] = issue.message;
          }
          setFieldErrors(map);
        }
        return;
      }

      setRsvps((prev) => [data.record, ...prev]);
      setRegistered((prev) => Math.min(totalSeats, prev + 1));
      setStudentName("");
      setRegNo("");
      setNote("");
      setStatus("success");
      setMessage("Seat reserved. You can cancel anytime below.");
    } catch {
      setStatus("error");
      setMessage("Network error while sending RSVP. Check your connection and retry.");
    }
  }

  async function handleCancel(id: string) {
    setCancellingId(id);
    setMessage("");
    try {
      const res = await fetch(`/api/rsvp/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!res.ok) {
        setStatus("error");
        setMessage("Unable to cancel registration.");
        return;
      }
      setRsvps((prev) => prev.filter((item) => item.id !== id));
      setRegistered((prev) => Math.max(0, prev - 1));
      setStatus("success");
      setMessage("Registration cancelled and seat released.");
    } catch {
      setStatus("error");
      setMessage("Network error while cancelling registration.");
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="border-t hairline pt-6 mt-8">
      <div className="max-w-[680px]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)]">
              Reserve a seat
            </h2>
            <p className="mt-1 text-[14px] text-[var(--color-ink-secondary)]">
              One registration per COMSATS ID. Live seat count updates immediately.
            </p>
          </div>
          <div className="w-full sm:w-[220px]">
            <SeatCapacityBar registered={registered} seats={totalSeats} />
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="studentName" className="block text-[13px] font-medium text-[var(--color-ink)]">
              Full name
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              required
              disabled={isFull}
              aria-invalid={Boolean(fieldErrors.studentName)}
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Hafiz Muhammad Noor"
              className="mt-1.5 field-input"
            />
            {fieldErrors.studentName && (
              <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.studentName}</p>
            )}
          </div>

          <div>
            <label htmlFor="regNo" className="block text-[13px] font-medium text-[var(--color-ink)]">
              Registration number
            </label>
            <input
              id="regNo"
              name="regNo"
              type="text"
              required
              disabled={isFull}
              aria-invalid={Boolean(fieldErrors.regNo)}
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
              placeholder="SP24-BCS-031"
              className="mt-1.5 field-input font-mono-tab"
            />
            {fieldErrors.regNo && (
              <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.regNo}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="note" className="block text-[13px] font-medium text-[var(--color-ink)]">
              Note for organizers (optional)
            </label>
            <input
              id="note"
              name="note"
              type="text"
              disabled={isFull}
              maxLength={240}
              aria-invalid={Boolean(fieldErrors.note)}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Topic question or laptop setup note"
              className="mt-1.5 field-input"
            />
            {fieldErrors.note && (
              <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.note}</p>
            )}
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={isFull || status === "submitting"} className="btn-primary">
              {isFull ? "Session full" : status === "submitting" ? "Recording..." : "Confirm seat"}
            </button>
            {message && (
              <span
                role="status"
                aria-live="polite"
                className={`text-[13px] font-medium ${
                  status === "error" ? "text-[var(--color-accent)]" : "text-[var(--color-ok)]"
                }`}
              >
                {message}
              </span>
            )}
          </div>
        </form>

        {rsvps.length > 0 && (
          <div className="mt-8 pt-5 border-t hairline">
            <h3 className="text-[14px] font-medium text-[var(--color-ink)]">
              Registered attendees ({rsvps.length})
            </h3>
            <ul className="mt-3 divide-y divide-[var(--color-rule)]">
              {rsvps.map((item) => (
                <li key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
                  <div>
                    <span className="font-medium text-[var(--color-ink)]">{item.studentName}</span>
                    <span className="ml-2 font-mono-tab text-[var(--color-ink-muted)]">{item.regNo}</span>
                    {item.note && (
                      <span className="block text-[var(--color-ink-secondary)] mt-0.5">{item.note}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
                      {item.createdAt.slice(0, 10)}
                    </span>
                    <button
                      type="button"
                      disabled={cancellingId === item.id}
                      onClick={() => handleCancel(item.id)}
                      className="text-[12px] font-medium text-[var(--color-accent)] hover:underline disabled:opacity-50"
                    >
                      {cancellingId === item.id ? "Removing..." : "Cancel"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
