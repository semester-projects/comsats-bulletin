export const metadata = {
  title: "Privacy Policy — COMSATS Bulletin",
};

export default function PrivacyPage() {
  return (
    <article className="max-w-[740px] space-y-6 text-[15px] leading-relaxed">
      <header className="pb-6 border-b hairline">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          Legal Notice
        </p>
        <h1 className="mt-2 font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
          Effective: Fall 2026
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">1. Information we collect</h2>
        <p className="text-[var(--color-ink-secondary)]">
          When you create an account, submit an event RSVP, or send a contact inquiry, we store only
          the fields you explicitly provide: your name, email address, COMSATS registration number,
          and optional organizer notes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">2. Authentication &amp; cookies</h2>
        <p className="text-[var(--color-ink-secondary)]">
          Session cookies are strictly necessary for authentication and are configured with
          HttpOnly, SameSite=Lax, and Secure attributes in production. We do not load third-party
          advertising trackers or cross-site analytics scripts.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">3. Data retention &amp; deletion</h2>
        <p className="text-[var(--color-ink-secondary)]">
          You may cancel event RSVPs directly from the event page or request full account removal
          through the institutional contact below.
        </p>
      </section>

      <section className="space-y-2 pt-4 border-t hairline">
        <h2 className="font-display text-[22px] font-medium">4. Data controller contact</h2>
        <p className="text-[var(--color-ink-secondary)]">
          [Placeholder: Official institutional data-controller email and mailing address]
        </p>
      </section>
    </article>
  );
}
