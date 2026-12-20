import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconCalendar } from "@/components/Icons";
import RsvpForm from "@/components/RsvpForm";
import ShareLinkButton from "@/components/ShareLinkButton";
import { getEventById, listRsvps } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) {
    return { title: "Event not found — COMSATS Bulletin" };
  }
  return {
    title: `${event.title} — COMSATS Bulletin`,
    description: event.summary,
  };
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)]"
        >
          <IconArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all events</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <a
            href={`/api/events/${encodeURIComponent(event.id)}/ics`}
            className="btn-quiet !py-2 !px-3 text-[13px]"
          >
            <IconCalendar className="w-3.5 h-3.5" />
            <span>Add to calendar (.ics)</span>
          </a>
          <ShareLinkButton path={`/events/${event.id}`} />
        </div>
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

      <RsvpForm
        eventId={event.id}
        initialRsvps={initialRsvps}
        initialRegistered={event.registered}
        totalSeats={event.seats}
      />
    </article>
  );
}
