"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IconSearch } from "@/components/Icons";
import type { CampusSociety } from "@/lib/data";

export default function SocietyDirectory({
  societies,
  eventCounts,
}: {
  societies: CampusSociety[];
  eventCounts: Record<string, number>;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return societies;
    return societies.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.focus.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q),
    );
  }, [societies, query]);

  return (
    <div>
      <div className="pb-5 border-b hairline flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-[300px]">
          <label htmlFor="society-search" className="sr-only">
            Filter societies
          </label>
          <IconSearch className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="society-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by society or focus area"
            className="field-input !pl-9"
          />
        </div>
        <span className="font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
          {filtered.length} of {societies.length} chapters
        </span>
      </div>

      <ul className="divide-y divide-[var(--color-rule)] border-b hairline">
        {filtered.map((soc) => {
          const activeEvents = eventCounts[soc.name] ?? 0;
          return (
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
                <div className="mt-3">
                  <Link
                    href={`/events?q=${encodeURIComponent(soc.name)}`}
                    className="text-[13px] font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] underline"
                  >
                    View {activeEvents} scheduled {activeEvents === 1 ? "event" : "events"}
                  </Link>
                </div>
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
          );
        })}
      </ul>
    </div>
  );
}
