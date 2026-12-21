import Link from "next/link";
import EventDirectory from "@/components/EventDirectory";
import SeatCapacityBar from "@/components/SeatCapacityBar";
import { IconPlus } from "@/components/Icons";
import { getAllEvents, getAllSocieties, getServerEdition } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const events = getAllEvents();
  const societies = getAllSocieties();
  const edition = getServerEdition();
  const featured = events.find((e) => e.featured) ?? events[0];
  const secondary = events.find((e) => e.id !== featured?.id);

  const eventCounts: Record<string, number> = {};
  for (const ev of events) {
    eventCounts[ev.society] = (eventCounts[ev.society] ?? 0) + 1;
  }

  return (
    <div className="space-y-12">
      {/* Split Editorial Hero Banner (SportsReel Forest-Green + Photo DNA) */}
      {featured ? (
        <section className="rounded-[18px] overflow-hidden bg-[var(--color-accent)] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center text-white">
            <p className="font-mono-tab text-[12px] text-white/75">
              {featured.category} · {featured.date} · {featured.venue}
            </p>
            <h1 className="mt-3 font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em] font-bold text-white">
              {featured.title}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-white/80 max-w-[48ch]">
              {featured.summary}
            </p>
            <p className="mt-3 text-[13px] text-white/65">
              {featured.society} · Speaker: {featured.speaker}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={`/events/${featured.id}`} className="btn-hero-light">
                Read detail →
              </Link>
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-[14px] font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <IconPlus className="w-4 h-4" />
                Publish event
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-[420px] bg-[#0a2923]">
            <img
              src="/images/hero-clinic.jpg"
              alt="Computer Science students collaborating in a campus lab during a technical clinic"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      ) : null}

      {/* Breaking / Featured Dispatches Grid */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
            Featured Dispatches
          </h2>
          <Link href="/events" className="text-[14px] font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap">
            See all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.slice(0, 2).map((ev, idx) => (
            <article
              key={ev.id}
              className="rounded-[14px] overflow-hidden border hairline bg-[var(--color-surface)] flex flex-col"
            >
              <div className="h-[200px] bg-[var(--color-paper-2)] overflow-hidden">
                <img
                  src={idx === 0 ? "/images/hero-clinic.jpg" : "/images/banner-ctf.jpg"}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px] font-mono-tab text-[var(--color-ink-muted)]">
                    <span className="text-[var(--color-accent)] font-medium">● {ev.category}</span>
                    <span>{ev.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[21px] leading-snug font-semibold text-[var(--color-ink)]">
                    <Link href={`/events/${ev.id}`} className="hover:text-[var(--color-accent)] transition-colors">
                      {ev.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-secondary)]">
                    {ev.summary}
                  </p>
                </div>

                <div className="pt-4 border-t hairline space-y-3">
                  <SeatCapacityBar registered={ev.registered} seats={ev.seats} />
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[var(--color-ink-muted)] truncate">{ev.venue}</span>
                    <Link
                      href={`/events/${ev.id}`}
                      className="font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap"
                    >
                      Reserve seat →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Split Editorial Row: Society Standings Table + Latest Campus Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-8 items-start">
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              Society Directory
            </h2>
            <Link href="/societies" className="text-[13px] font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap">
              All chapters →
            </Link>
          </div>

          <div className="rounded-[14px] border hairline bg-[var(--color-surface)] overflow-x-auto">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b hairline text-[var(--color-ink-muted)] bg-[var(--color-paper)]">
                  <th className="py-3 px-4 font-medium">#</th>
                  <th className="py-3 px-4 font-medium">Chapter</th>
                  <th className="py-3 px-4 font-medium text-right">Est.</th>
                  <th className="py-3 px-4 font-medium text-right">Members</th>
                  <th className="py-3 px-4 font-medium text-right">Events</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-rule)]">
                {societies.map((soc, i) => (
                  <tr key={soc.slug} className="hover:bg-[var(--color-paper)] transition-colors">
                    <td className="py-3 px-4 font-mono-tab text-[var(--color-ink-muted)]">{i + 1}</td>
                    <td className="py-3 px-4 font-medium text-[var(--color-ink)]">
                      <Link href={`/events?q=${encodeURIComponent(soc.name)}`} className="hover:text-[var(--color-accent)]">
                        {soc.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 font-mono-tab text-right text-[var(--color-ink-secondary)]">{soc.founded}</td>
                    <td className="py-3 px-4 font-mono-tab text-right text-[var(--color-ink-secondary)]">{soc.members}</td>
                    <td className="py-3 px-4 font-mono-tab text-right font-medium text-[var(--color-accent)]">
                      {eventCounts[soc.name] ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Highlight Banner Card (SportsReel bottom feature card DNA) */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              Campus Desk
            </h2>
            <span className="font-mono-tab text-[12px] text-[var(--color-ink-muted)]">{edition}</span>
          </div>

          {secondary && (
            <div className="relative rounded-[14px] overflow-hidden min-h-[290px] bg-[var(--color-accent)] flex items-end">
              <img
                src="/images/banner-ctf.jpg"
                alt={secondary.title}
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="relative z-10 p-7 bg-gradient-to-t from-[#092923]/95 via-[#092923]/65 to-transparent w-full text-white">
                <p className="font-mono-tab text-[12px] text-white/80">
                  {secondary.society} · {secondary.date}
                </p>
                <h3 className="mt-1.5 font-display text-[24px] leading-snug font-bold text-white">
                  {secondary.title}
                </h3>
                <p className="mt-2 text-[13px] text-white/80 line-clamp-2 max-w-[52ch]">
                  {secondary.summary}
                </p>
                <div className="mt-4">
                  <Link href={`/events/${secondary.id}`} className="btn-hero-light !py-2 !px-4 text-[13px]">
                    Read detail →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Full Interactive Schedule Directory */}
      <section className="pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
            Interactive Schedule
          </h2>
          <Link href="/submit" className="text-[14px] font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap">
            Publish a new notice →
          </Link>
        </div>

        <EventDirectory events={events} />
      </section>
    </div>
  );
}
