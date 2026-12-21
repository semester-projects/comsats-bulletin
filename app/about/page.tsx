import Link from "next/link";

export const metadata = {
  title: "About — COMSATS Bulletin",
};

export default function AboutPage() {
  return (
    <article className="max-w-[740px] space-y-6">
      <header className="pb-6 border-b hairline">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          Masthead &amp; Mandate
        </p>
        <h1 className="mt-2 font-display text-[36px] sm:text-[42px] leading-tight font-medium text-[var(--color-ink)]">
          About COMSATS Bulletin
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--color-ink-secondary)]">
          COMSATS Bulletin is a campus events and technical societies publication built for Computer
          Science students at COMSATS University Islamabad.
        </p>
      </header>

      <section className="space-y-3 text-[15px] leading-relaxed text-[var(--color-ink)]">
        <h2 className="font-display text-[24px] font-medium">Editorial scope</h2>
        <p>
          Student chapters run dozens of workshops, reading groups, security competitions, and
          alumni panels each semester. COMSATS Bulletin brings those notices into one readable,
          chronological index with seat capacity tracking, calendar exports, and verifiable RSVP
          rosters.
        </p>
      </section>

      <section className="space-y-3 text-[15px] leading-relaxed text-[var(--color-ink)] pt-4 border-t hairline">
        <h2 className="font-display text-[24px] font-medium">Editorial desk &amp; advisors</h2>
        <div className="p-4 rounded-[6px] border hairline bg-[var(--color-surface)] text-[14px] text-[var(--color-ink-secondary)]">
          [Placeholder: Add official Department of Computer Science faculty advisor and student
          editorial staff names once confirmed.]
        </div>
      </section>

      <section className="space-y-3 text-[15px] leading-relaxed text-[var(--color-ink)] pt-4 border-t hairline">
        <h2 className="font-display text-[24px] font-medium">Engineering &amp; security</h2>
        <p>
          Built with Next.js App Router, TypeScript, Drizzle ORM, and Better Auth. Security controls
          include strict Content-Security-Policy headers, HttpOnly session cookies, server-side
          Data Access Layer verification, Zod input validation, and per-endpoint rate limiting.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link href="/events" className="btn-primary">Browse events</Link>
          <Link href="/contact" className="btn-quiet">Contact the desk</Link>
        </div>
      </section>
    </article>
  );
}
