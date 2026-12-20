"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EVENT_CATEGORIES } from "@/lib/validation";

export default function SubmitEventForm({ societies }: { societies: string[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<(typeof EVENT_CATEGORIES)[number]>("Workshop");
  const [society, setSociety] = useState(societies[0] ?? "");
  const [date, setDate] = useState("2026-11-18");
  const [time, setTime] = useState("14:00 – 16:00");
  const [venue, setVenue] = useState("");
  const [seats, setSeats] = useState("50");
  const [speaker, setSpeaker] = useState("");
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          society,
          date,
          time,
          venue,
          seats: Number(seats),
          speaker,
          summary,
          details,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not publish event.");
        if (Array.isArray(data.issues)) {
          const map: Record<string, string> = {};
          for (const issue of data.issues) {
            if (issue.field && !map[issue.field]) map[issue.field] = issue.message;
          }
          setFieldErrors(map);
        }
        return;
      }

      router.push(`/events/${data.event.id}`);
      router.refresh();
    } catch {
      setStatus("error");
      setErrorMsg("Network error while publishing event.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-[760px] space-y-5">
      {errorMsg && (
        <div
          role="alert"
          className="px-4 py-3 rounded-[6px] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[13px] text-[var(--color-accent)] font-medium"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="block text-[13px] font-medium">
            Event title
          </label>
          <input
            id="title"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.title)}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="PostgreSQL Indexing & Query Planning Workshop"
            className="mt-1.5 field-input"
          />
          {fieldErrors.title && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.title}</p>}
        </div>

        <div>
          <label htmlFor="category" className="block text-[13px] font-medium">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as (typeof EVENT_CATEGORIES)[number])}
            className="mt-1.5 field-input"
          >
            {EVENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="society" className="block text-[13px] font-medium">
            Organizing society
          </label>
          <input
            id="society"
            list="campus-societies-list"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.society)}
            value={society}
            onChange={(e) => setSociety(e.target.value)}
            placeholder="ACM COMSATS Student Chapter"
            className="mt-1.5 field-input"
          />
          <datalist id="campus-societies-list">
            {societies.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          {fieldErrors.society && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.society}</p>}
        </div>

        <div>
          <label htmlFor="date" className="block text-[13px] font-medium">
            Date
          </label>
          <input
            id="date"
            type="date"
            required
            aria-invalid={Boolean(fieldErrors.date)}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 field-input font-mono-tab"
          />
          {fieldErrors.date && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.date}</p>}
        </div>

        <div>
          <label htmlFor="time" className="block text-[13px] font-medium">
            Time range
          </label>
          <input
            id="time"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.time)}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="14:00 – 16:00"
            className="mt-1.5 field-input font-mono-tab"
          />
          {fieldErrors.time && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.time}</p>}
        </div>

        <div>
          <label htmlFor="venue" className="block text-[13px] font-medium">
            Campus venue
          </label>
          <input
            id="venue"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.venue)}
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="CS Block, Lab 2 (Room 108)"
            className="mt-1.5 field-input"
          />
          {fieldErrors.venue && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.venue}</p>}
        </div>

        <div>
          <label htmlFor="seats" className="block text-[13px] font-medium">
            Seat capacity
          </label>
          <input
            id="seats"
            type="number"
            min={5}
            max={500}
            required
            aria-invalid={Boolean(fieldErrors.seats)}
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="mt-1.5 field-input font-mono-tab"
          />
          {fieldErrors.seats && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.seats}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="speaker" className="block text-[13px] font-medium">
            Speaker or session lead
          </label>
          <input
            id="speaker"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.speaker)}
            value={speaker}
            onChange={(e) => setSpeaker(e.target.value)}
            placeholder="Dr. Kamran Aziz"
            className="mt-1.5 field-input"
          />
          {fieldErrors.speaker && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.speaker}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="summary" className="block text-[13px] font-medium">
            Short summary (shown on the bulletin index)
          </label>
          <textarea
            id="summary"
            rows={2}
            required
            aria-invalid={Boolean(fieldErrors.summary)}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Concise two-sentence overview of what attendees will learn or build."
            className="mt-1.5 field-input"
          />
          {fieldErrors.summary && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.summary}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="details" className="block text-[13px] font-medium">
            Full session details &amp; prerequisites
          </label>
          <textarea
            id="details"
            rows={4}
            required
            aria-invalid={Boolean(fieldErrors.details)}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Agenda, software requirements, and room check-in notes."
            className="mt-1.5 field-input"
          />
          {fieldErrors.details && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.details}</p>}
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "submitting"} className="btn-primary">
          {status === "submitting" ? "Publishing..." : "Publish to bulletin"}
        </button>
        <span className="text-[12px] text-[var(--color-ink-muted)]">
          Validated server-side with Zod and immediately listed on /events.
        </span>
      </div>
    </form>
  );
}
