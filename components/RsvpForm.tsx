"use client";

import { useState } from "react";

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
}: {
  eventId: string;
  initialRsvps: RsvpItem[];
}) {
  const [studentName, setStudentName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [rsvps, setRsvps] = useState<RsvpItem[]>(initialRsvps);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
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
        return;
      }
      setRsvps((prev) => [data.record, ...prev]);
      setStudentName("");
      setRegNo("");
      setNote("");
      setStatus("success");
      setMessage("Seat reserved for this session.");
    } catch {
      setStatus("error");
      setMessage("Network error while sending RSVP.");
    }
  }

  return (
    <div className="border-t hairline pt-6 mt-8">
      <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)]">
        Reserve a seat
      </h2>
      <p className="mt-1 text-[14px] text-[var(--color-ink-secondary)]">
        Submit your name and COMSATS registration number to register through the API route.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[680px]">
        <div>
          <label htmlFor="studentName" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Full name
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Hafiz Muhammad Noor"
            className="mt-1.5 w-full px-3 py-2 text-[14px] rounded-[6px] border hairline bg-[var(--color-surface)]"
          />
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
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            placeholder="SP24-BCS-031"
            className="mt-1.5 w-full px-3 py-2 text-[14px] font-mono-tab rounded-[6px] border hairline bg-[var(--color-surface)]"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="note" className="block text-[13px] font-medium text-[var(--color-ink)]">
            Note for organizers (optional)
          </label>
          <input
            id="note"
            name="note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Topic question or laptop setup note"
            className="mt-1.5 w-full px-3 py-2 text-[14px] rounded-[6px] border hairline bg-[var(--color-surface)]"
          />
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
          <button type="submit" disabled={status === "submitting"} className="btn-primary">
            {status === "submitting" ? "Recording..." : "Confirm seat"}
          </button>
          {message && (
            <span
              role="status"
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
        <div className="mt-8 pt-5 border-t hairline max-w-[680px]">
          <h3 className="text-[14px] font-medium text-[var(--color-ink)]">
            Recent registrations ({rsvps.length})
          </h3>
          <ul className="mt-3 divide-y divide-[var(--color-rule)]">
            {rsvps.map((item) => (
              <li key={item.id} className="py-2.5 flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                <div>
                  <span className="font-medium text-[var(--color-ink)]">{item.studentName}</span>
                  <span className="ml-2 font-mono-tab text-[var(--color-ink-muted)]">{item.regNo}</span>
                  {item.note && (
                    <span className="block text-[var(--color-ink-secondary)] mt-0.5">{item.note}</span>
                  )}
                </div>
                <span className="font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
                  {item.createdAt.slice(0, 10)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
