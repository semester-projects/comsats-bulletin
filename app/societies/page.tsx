import { getAllSocieties } from "@/lib/data";

export const metadata = {
  title: "Societies — COMSATS Bulletin",
};

export default function SocietiesPage() {
  const societies = getAllSocieties();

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

      <ul className="divide-y divide-[var(--color-rule)] border-b hairline">
        {societies.map((soc) => (
          <li
            key={soc.slug}
            className="py-6 grid grid-cols-1 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-6"
          >
            <div>
              <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)]">
                {soc.name}
              </h2>
              <p className="mt-1 text-[13px] font-medium text-[var(--color-accent)]">
                {soc.focus}
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-ink-secondary)] max-w-[60ch]">
                {soc.description}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-[13px] content-start">
              <div>
                <dt className="text-[var(--color-ink-muted)]">Founded</dt>
                <dd className="mt-0.5 font-mono-tab text-[var(--color-ink)]">{soc.founded}</dd>
              </div>
              <div>
                <dt className="text-[var(--color-ink-muted)]">Members</dt>
                <dd className="mt-0.5 font-mono-tab text-[var(--color-ink)]">{soc.members}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[var(--color-ink-muted)]">Student lead</dt>
                <dd className="mt-0.5 text-[var(--color-ink)]">{soc.lead}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[var(--color-ink-muted)]">Weekly meeting</dt>
                <dd className="mt-0.5 text-[var(--color-ink)]">{soc.meetingDay}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
