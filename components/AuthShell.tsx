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
    <section className="rounded-[18px] overflow-hidden border hairline bg-[var(--color-surface)] grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
      <aside className="bg-[var(--color-accent)] text-[#eef4f2] p-8 sm:p-10 flex flex-col justify-between gap-8">
        <div>
          <p className="font-mono-tab text-[12px] text-white/75 font-medium">
            {sectionLabel}
          </p>
          <h1 className="mt-3 font-display text-[34px] sm:text-[40px] leading-[1.08] tracking-[-0.02em] font-bold text-white">
            {headline}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80 max-w-[44ch]">
            {deck}
          </p>
        </div>

        <ul className="space-y-2.5 text-[13px] leading-relaxed text-white/80 pt-6 border-t border-white/15">
          {notes.map((note) => (
            <li key={note} className="pl-3 border-l border-white/30">
              {note}
            </li>
          ))}
        </ul>
      </aside>

      <div className="p-8 sm:p-10 flex items-center">
        <div className="max-w-[440px] w-full mx-auto">{children}</div>
      </div>
    </section>
  );
}
