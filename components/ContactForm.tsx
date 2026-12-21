"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message.");
        if (Array.isArray(data.issues)) {
          const map: Record<string, string> = {};
          for (const issue of data.issues) {
            if (issue.field && !map[issue.field]) map[issue.field] = issue.message;
          }
          setFieldErrors(map);
        }
        return;
      }
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStatus("sent");
      setFeedback("Message recorded. Reference ID: " + data.id);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {feedback && (
        <div
          role="status"
          className={`px-4 py-3 rounded-[6px] border text-[13px] font-medium ${
            status === "error"
              ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
              : "border-[var(--color-ok)] bg-[var(--color-ok-soft)] text-[var(--color-ok)]"
          }`}
        >
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block text-[13px] font-medium">Full name</label>
          <input
            id="c-name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 field-input min-h-[44px]"
          />
          {fieldErrors.name && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-[13px] font-medium">Email address</label>
          <input
            id="c-email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 field-input min-h-[44px]"
          />
          {fieldErrors.email && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="c-subject" className="block text-[13px] font-medium">Subject</label>
        <input
          id="c-subject"
          type="text"
          required
          aria-invalid={Boolean(fieldErrors.subject)}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Correction, society listing, or technical issue"
          className="mt-1.5 field-input min-h-[44px]"
        />
        {fieldErrors.subject && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.subject}</p>}
      </div>

      <div>
        <label htmlFor="c-message" className="block text-[13px] font-medium">Message</label>
        <textarea
          id="c-message"
          rows={5}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 field-input"
        />
        {fieldErrors.message && <p className="mt-1 text-[12px] text-[var(--color-accent)]">{fieldErrors.message}</p>}
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary min-h-[44px]">
        {status === "sending" ? "Sending..." : "Send to editorial desk"}
      </button>
    </form>
  );
}
