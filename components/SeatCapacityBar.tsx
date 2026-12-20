export default function SeatCapacityBar({
  registered,
  seats,
}: {
  registered: number;
  seats: number;
}) {
  const safeSeats = Math.max(1, seats);
  const ratio = Math.min(100, Math.round((registered / safeSeats) * 100));
  const open = Math.max(0, seats - registered);
  const low = open <= Math.max(5, Math.floor(seats * 0.15));

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-[12px] font-mono-tab text-[var(--color-ink-muted)]">
        <span>
          {open === 0 ? "Session full" : `${open} of ${seats} seats open`}
        </span>
        <span>{ratio}% filled</span>
      </div>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--color-paper-2)] overflow-hidden"
        role="progressbar"
        aria-valuenow={registered}
        aria-valuemin={0}
        aria-valuemax={seats}
        aria-label="Seat occupancy"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-200 ${
            low ? "bg-[var(--color-accent)]" : "bg-[var(--color-ink)]"
          }`}
          style={{ width: `${ratio}%` }}
        />
      </div>
    </div>
  );
}
