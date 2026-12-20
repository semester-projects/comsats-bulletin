import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 max-w-[560px]">
      <p className="font-mono-tab text-[13px] text-[var(--color-accent)] font-medium">
        HTTP 404
      </p>
      <h1 className="mt-2 font-display text-[40px] leading-tight font-medium text-[var(--color-ink)]">
        Notice not found
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
        The event dispatch or bulletin page you requested does not exist in the Fall 2026
        directory, or its link has been retired.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href="/" className="btn-primary">
          Return to front page
        </Link>
        <Link href="/events" className="btn-quiet">
          Browse all events
        </Link>
      </div>
    </section>
  );
}
