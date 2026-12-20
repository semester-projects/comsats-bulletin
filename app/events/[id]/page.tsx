import Link from "next/link";
import { notFound } from "next/navigation";
import RsvpForm from "@/components/RsvpForm";
import { getAllEvents, getEventById, listRsvps } from "@/lib/data";

export function generateStaticParams() {
  return getAllEvents().map((ev) => ({ id: ev.id }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  const initialRsvps = listRsvps(event.id);
  const seatsLeft = Math.max(0, event.seats - event.registered);

  return (
    <article className="max-w-[820px]">
      <div className="mb-5">
        <Link
          href="/events"
          className="text-[13px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)]"
        >
          ← Back to all events
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
        <span className="text-[var(--color-accent)] font-medium">{event.category}</span>
        <span>·</span>
        <span>{event.date}</span>
        <span>·</span>
        <span>{event.time}</span>
      </div>

      <h1 className="mt-3 font-display text-[36px] sm:text-[42px] leading-[1.1] font-medium text-[var(--color-ink)]">
        {event.title}
      </h1>

      <p className="mt-4 text-[17px] leading-relaxed text-[var(--color-ink-secondary)]">
        {event.summary}
      </p>

      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-t border-b hairline text-[14px]">
        <div>
          <dt className="text-[12px] text-[var(--color-ink-muted)]">Organizer</dt>
          <dd className="mt-0.5 font-medium text-[var(--color-ink)]">{event.society}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[var(--color-ink-muted)]">Speaker</dt>
          <dd className="mt-0.5 font-medium text-[var(--color-ink)]">{event.speaker}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[var(--color-ink-muted)]">Venue</dt>
          <dd className="mt-0.5 font-medium text-[var(--color-ink)]">{event.venue}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[var(--color-ink-muted)]">Capacity</dt>
          <dd className="mt-0.5 font-mono-tab font-medium text-[var(--color-ink)]">
            {seatsLeft} open / {event.seats} total
          </dd>
        </div>
      </dl>

      <div className="mt-6 text-[15px] leading-relaxed text-[var(--color-ink)] max-w-[68ch]">
        <h2 className="font-display text-[22px] font-medium mb-2">Session details</h2>
        <p>{event.details}</p>
      </div>

      <RsvpForm eventId={event.id} initialRsvps={initialRsvps} />
    </article>
  );
}
