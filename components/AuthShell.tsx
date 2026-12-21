import type { ReactNode } from "react";

export default function AuthShell({
  sectionLabel,
  headline,
  deck,
  notes,
  children,
}: {
  sectionLabel: string;
  headline: string;
  deck: string;
  notes: string[];
  children: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] gap-10 py-4 items-start">
      <aside className="lg:pr-8 lg:border-r hairline">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          {sectionLabel}
        </p>
        <h1 className="mt-2 font-display text-[36px] sm:text-[42px] leading-[1.08] tracking-[-0.02em] font-medium text-[var(--color-ink)]">
          {headline}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)] max-w-[46ch]">
          {deck}
        </p>

        <div className="double-rule my-6" />

        <ul className="space-y-2.5 text-[13px] leading-relaxed text-[var(--color-ink-secondary)]">
          {notes.map((note) => (
            <li key={note} className="pl-3 border-l border-[var(--color-rule)]">
              {note}
            </li>
          ))}
        </ul>
      </aside>

      <div className="max-w-[480px] w-full">{children}</div>
    </section>
  );
}
