"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { IconBookmark, IconSearch } from "@/components/Icons";
import SeatCapacityBar from "@/components/SeatCapacityBar";
import type { CampusEvent } from "@/lib/data";
import { useSavedEvents } from "@/lib/useSavedEvents";

const CATEGORIES = ["All", "Workshop", "Competition", "Seminar", "Hackathon"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];
type SortMode = "date" | "seats";

export default function EventDirectory({
  events,
  initialQuery = "",
  initialCategory = "All",
}: {
  events: CampusEvent[];
  initialQuery?: string;
  initialCategory?: string;
}) {
  const validInitialCat = (CATEGORIES as readonly string[]).includes(initialCategory)
    ? (initialCategory as CategoryFilter)
    : "All";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(validInitialCat);
  const [sortBy, setSortBy] = useState<SortMode>("date");
  const [savedOnly, setSavedOnly] = useState(false);
  const { savedIds, toggleSaved } = useSavedEvents();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync active filters to browser URL without full reload
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    if (category !== "All") params.set("category", category);
    else params.delete("category");
    if (sortBy !== "date") params.set("sort", sortBy);
    else params.delete("sort");

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [query, category, sortBy]);

  // Keyboard shortcut: '/' focuses search, Escape clears when focused
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const inField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (e.key === "/" && !inField) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInputRef.current) {
        setQuery("");
        searchInputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = events.filter((ev) => {
      const matchCat = category === "All" || ev.category === category;
      const matchSaved = !savedOnly || savedIds.includes(ev.id);
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.society.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.speaker.toLowerCase().includes(q);
      return matchCat && matchSaved && matchQuery;
    });

    if (sortBy === "seats") {
      return [...list].sort((a, b) => (b.seats - b.registered) - (a.seats - a.registered));
    }
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [events, query, category, savedOnly, savedIds, sortBy]);

  return (
    <section aria-label="Interactive event directory">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b hairline">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-[6px] border whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-surface)] border-[var(--color-ink)]"
                    : "bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-rule)] hover:border-[var(--color-ink-secondary)]"
                }`}
              >
                {cat}
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-[6px] border whitespace-nowrap transition-colors ${
              savedOnly
                ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-accent)]"
                : "bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-rule)] hover:border-[var(--color-ink-secondary)]"
            }`}
          >
            <IconBookmark filled={savedOnly} className="w-3.5 h-3.5" />
            <span>Saved ({savedIds.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-[270px]">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <IconSearch className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, society, venue"
              className="field-input !pl-9 !pr-9"
            />
            {!query && (
              <kbd className="keycap absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                /
              </kbd>
            )}
          </div>

          <select
            aria-label="Sort events"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="px-3 py-2 text-[13px] rounded-[6px] border hairline bg-[var(--color-surface)] text-[var(--color-ink)]"
          >
            <option value="date">Sort by date</option>
            <option value="seats">Sort by open seats</option>
          </select>

          <span className="font-mono-tab text-[12px] text-[var(--color-ink-muted)] whitespace-nowrap" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "event" : "events"}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 border-b hairline text-[var(--color-ink-secondary)]">
          <p className="text-[15px]">
            No campus events match your current filters.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setSavedOnly(false);
              }}
              className="btn-quiet"
            >
              Reset filters
            </button>
            <Link href="/submit" className="btn-primary">
              Publish a new event
            </Link>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-rule)] border-b hairline">
          {filtered.map((ev) => {
            const isSaved = savedIds.includes(ev.id);
            return (
              <li
                key={ev.id}
                className="py-6 grid grid-cols-1 md:grid-cols-[140px_minmax(0,1fr)_210px] gap-5 items-start"
              >
                <div className="font-mono-tab text-[13px] text-[var(--color-ink-secondary)]">
                  <div className="text-[var(--color-ink)] font-medium">{ev.date}</div>
                  <div className="mt-0.5 text-[12px] text-[var(--color-ink-muted)]">{ev.time}</div>
                  <div className="mt-2 inline-block text-[12px] text-[var(--color-accent)] font-medium">
                    {ev.category}
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-[22px] leading-snug font-medium text-[var(--color-ink)]">
                    <Link
                      href={`/events/${ev.id}`}
                      className="hover:text-[var(--color-accent)] transition-colors"
                    >
                      {ev.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink-secondary)] max-w-[66ch]">
                    {ev.summary}
                  </p>
                  <p className="mt-2 text-[13px] text-[var(--color-ink-muted)]">
                    {ev.society} · {ev.venue}
                  </p>
                </div>

                <div className="flex flex-col items-stretch gap-3">
                  <SeatCapacityBar registered={ev.registered} seats={ev.seats} />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSaved(ev.id)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[6px] border whitespace-nowrap transition-colors ${
                        isSaved
                          ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-accent)]"
                          : "bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-rule)] hover:border-[var(--color-ink-secondary)]"
                      }`}
                    >
                      <IconBookmark filled={isSaved} className="w-3.5 h-3.5" />
                      <span>{isSaved ? "Saved" : "Save"}</span>
                    </button>
                    <Link
                      href={`/events/${ev.id}`}
                      className="px-3.5 py-1.5 text-[13px] font-medium rounded-[6px] bg-[var(--color-ink)] text-[#fbf9f5] hover:bg-[var(--color-accent)] whitespace-nowrap transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
