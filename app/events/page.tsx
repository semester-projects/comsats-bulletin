import EventDirectory from "@/components/EventDirectory";
import { getAllEvents } from "@/lib/data";

export const metadata = {
  title: "Events — COMSATS Bulletin",
};

export default function EventsPage() {
  const events = getAllEvents();

  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline">
        <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Campus events directory
        </h1>
        <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)] max-w-[66ch]">
          Filter workshops, seminars, hackathons, and security competitions across the Islamabad
          campus. Select any listing for full venue details and seat registration.
        </p>
      </header>

      <EventDirectory events={events} />
    </div>
  );
}
