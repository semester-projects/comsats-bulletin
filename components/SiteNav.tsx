"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconClose, IconMenu, IconPlus } from "@/components/Icons";

const LINKS = [
  { href: "/", label: "Front page" },
  { href: "/events", label: "Events" },
  { href: "/societies", label: "Societies" },
  { href: "/admin", label: "Organizer desk" },
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-[14px] font-medium">
          {LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap pb-1 border-b-2 transition-colors ${
                  active
                    ? "border-[var(--color-accent)] text-[var(--color-ink)]"
                    : "border-transparent text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/submit" className="btn-primary !py-2 !px-3.5 text-[13px]">
            <IconPlus className="w-3.5 h-3.5" />
            Publish event
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden btn-quiet !px-3 !py-2"
        >
          {open ? <IconClose /> : <IconMenu />}
          <span>Menu</span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden mt-4 pt-4 border-t hairline flex flex-col gap-3 text-[15px] font-medium"
        >
          {LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`py-1.5 ${
                  active ? "text-[var(--color-accent)]" : "text-[var(--color-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/submit"
            onClick={() => setOpen(false)}
            className="btn-primary mt-1 w-fit"
          >
            <IconPlus className="w-3.5 h-3.5" />
            Publish event
          </Link>
        </nav>
      )}
    </div>
  );
}
