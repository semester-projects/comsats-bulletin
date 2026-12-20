import SubmitEventForm from "@/components/SubmitEventForm";
import { getAllSocieties } from "@/lib/data";

export const metadata = {
  title: "Publish event — COMSATS Bulletin",
};

export default function SubmitEventPage() {
  const societies = getAllSocieties().map((s) => s.name);

  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline max-w-[760px]">
        <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Publish a campus event
        </h1>
        <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)]">
          Submit a verified society workshop, seminar, hackathon, or competition to the Islamabad
          Campus bulletin. Published entries get a live detail page, RSVP tracking, and calendar
          export.
        </p>
      </header>

      <SubmitEventForm societies={societies} />
    </div>
  );
}
