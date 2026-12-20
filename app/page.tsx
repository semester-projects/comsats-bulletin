import Link from "next/link";
import EventDirectory from "@/components/EventDirectory";
import { getAllEvents, getAllSocieties, getServerEdition } from "@/lib/data";

export default function HomePage() {
  const events = getAllEvents();
  const societies = getAllSocieties();
  const edition = getServerEdition();
  const featured = events.find((e) => e.featured) ?? events[0];
  const totalSeats = events.reduce((acc, e) => acc + (e.seats - e.registered), 0);

  return (
    <div>
      {/* Lead broadsheet story */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-8 pb-8 border-b hairline">
        <article className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
            <span className="text-[var(--color-accent)] font-medium">{featured.category}</span>
            <span>·</span>
            <span>{featured.date}</span>
            <span>·</span>
            <span>{featured.venue}</span>
          </div>

          <h1 className="mt-3 font-display text-[36px] sm:text-[46px] leading-[1.08] tracking-[-0.02em] font-medium text-[var(--color-ink)]">
            {featured.title}
          </h1>

          <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-ink-secondary)] max-w-[62ch]">
            {featured.summary}
          </p>

          <p className="mt-3 text-[14px] text-[var(--color-ink-muted)]">
            Hosted by {featured.society} · Speaker: {featured.speaker}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={`/events/${featured.id}`} className="btn-primary">
              Read dispatch &amp; reserve seat
            </Link>
            <Link href="/events" className="btn-quiet">
              Browse all {events.length} events
            </Link>
          </div>
        </article>

        <aside className="lg:border-l lg:pl-8 hairline flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-display text-[22px] font-medium text-[var(--color-ink)]">
              Campus desk summary
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--color-ink-secondary)] leading-relaxed">
              Server-rendered schedule loaded directly from the campus bulletin dataset and live
              deployment environment.
            </p>

            <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-b hairline py-4">
              <div>
                <dt className="text-[12px] text-[var(--color-ink-muted)]">Scheduled</dt>
                <dd className="mt-1 font-mono-tab text-[24px] font-medium text-[var(--color-ink)]">
                  {events.length}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--color-ink-muted)]">Societies</dt>
                <dd className="mt-1 font-mono-tab text-[24px] font-medium text-[var(--color-ink)]">
                  {societies.length}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--color-ink-muted)]">Open seats</dt>
                <dd className="mt-1 font-mono-tab text-[24px] font-medium text-[var(--color-accent)]">
                  {totalSeats}
                </dd>
              </div>
            </dl>
          </div>

          <div className="text-[13px] text-[var(--color-ink-muted)]">
            <div className="font-medium text-[var(--color-ink)]">Server edition</div>
            <div className="mt-0.5 font-mono-tab">{edition}</div>
          </div>
        </aside>
      </section>

      {/* Interactive schedule index */}
      <section className="pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display text-[28px] font-medium text-[var(--color-ink)]">
            Upcoming schedule
          </h2>
          <Link
            href="/societies"
            className="text-[14px] text-[var(--color-accent)] hover:underline whitespace-nowrap"
          >
            View active societies
          </Link>
        </div>

        <EventDirectory events={events} />
      </section>
    </div>
  );
}
