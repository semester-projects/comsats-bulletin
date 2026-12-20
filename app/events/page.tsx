import Link from "next/link";
import EventDirectory from "@/components/EventDirectory";
import { IconPlus } from "@/components/Icons";
import { getAllEvents } from "@/lib/data";

export const metadata = {
  title: "Events — COMSATS Bulletin",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;
  const events = getAllEvents();

  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
            Campus events directory
          </h1>
          <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)] max-w-[66ch]">
            Filter workshops, seminars, hackathons, and security competitions across the Islamabad
            campus. Press <kbd className="keycap">/</kbd> to search.
          </p>
        </div>
        <Link href="/submit" className="btn-primary w-fit">
          <IconPlus className="w-4 h-4" />
          Publish event
        </Link>
      </header>

      <EventDirectory
        events={events}
        initialQuery={typeof q === "string" ? q : ""}
        initialCategory={typeof category === "string" ? category : "All"}
      />
    </div>
  );
}
