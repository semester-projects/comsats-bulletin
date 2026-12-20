import SocietyDirectory from "@/components/SocietyDirectory";
import { getAllEvents, getAllSocieties } from "@/lib/data";

export const metadata = {
  title: "Societies — COMSATS Bulletin",
};

export default function SocietiesPage() {
  const societies = getAllSocieties();
  const events = getAllEvents();
  const eventCounts: Record<string, number> = {};
  for (const ev of events) {
    eventCounts[ev.society] = (eventCounts[ev.society] ?? 0) + 1;
  }

  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline">
        <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Student societies &amp; technical chapters
        </h1>
        <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)] max-w-[66ch]">
          Active technical organizations registered with the Department of Computer Science at
          COMSATS University Islamabad.
        </p>
      </header>

      <SocietyDirectory societies={societies} eventCounts={eventCounts} />
    </div>
  );
}
