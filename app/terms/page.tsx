export const metadata = {
  title: "Terms of Service — COMSATS Bulletin",
};

export default function TermsPage() {
  return (
    <article className="max-w-[740px] space-y-6 text-[15px] leading-relaxed">
      <header className="pb-6 border-b hairline">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          Legal Notice
        </p>
        <h1 className="mt-2 font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Terms of Service
        </h1>
        <p className="mt-2 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
          Effective: Fall 2026
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">1. Acceptable use</h2>
        <p className="text-[var(--color-ink-secondary)]">
          COMSATS Bulletin is intended for publishing and registering for legitimate academic,
          technical, and student society events at COMSATS University Islamabad. Automated spam,
          falsified registrations, or unauthorized probing of administrative endpoints is prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">2. Event accuracy</h2>
        <p className="text-[var(--color-ink-secondary)]">
          Organizing societies are responsible for keeping venue, time, and seat capacity accurate.
          The editorial desk reserves the right to remove duplicate or inaccurate notices.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-[22px] font-medium">3. Account security</h2>
        <p className="text-[var(--color-ink-secondary)]">
          Keep your password confidential and sign out on shared lab machines. Report suspected
          unauthorized access immediately through the Contact page.
        </p>
      </section>

      <section className="space-y-2 pt-4 border-t hairline">
        <h2 className="font-display text-[22px] font-medium">4. Contact</h2>
        <p className="text-[var(--color-ink-secondary)]">
          [Placeholder: Official institutional legal/editorial contact email]
        </p>
      </section>
    </article>
  );
}
