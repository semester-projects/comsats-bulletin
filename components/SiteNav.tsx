"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { IconClose, IconMenu, IconPlus } from "@/components/Icons";
import { signOut, useSession } from "@/lib/auth-client";

const LINKS = [
  { href: "/", label: "Front page" },
  { href: "/events", label: "Events" },
  { href: "/societies", label: "Societies" },
  { href: "/about", label: "About" },
  { href: "/admin", label: "Desk" },
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  async function handleSignOut() {
    await signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-[14px] font-medium">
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

          <span className="h-4 w-px bg-[var(--color-rule)]" aria-hidden="true" />

          {session?.user ? (
            <>
              <Link
                href="/account"
                aria-current={isActive("/account") ? "page" : undefined}
                className="whitespace-nowrap text-[13px] text-[var(--color-ink)] hover:text-[var(--color-accent)]"
              >
                Account
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="whitespace-nowrap text-[13px] text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)]"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap text-[13px] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="whitespace-nowrap text-[13px] text-[var(--color-ink)] hover:text-[var(--color-accent)]"
              >
                Sign up
              </Link>
            </>
          )}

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
          className="btn-quiet lg:hidden !px-3 !py-2"
        >
          {open ? <IconClose /> : <IconMenu />}
          <span>Menu</span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="lg:hidden mt-4 pt-4 border-t hairline flex flex-col gap-3 text-[15px] font-medium"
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

          <div className="pt-2 border-t hairline flex flex-wrap items-center gap-4 text-[14px]">
            {session?.user ? (
              <>
                <Link href="/account" onClick={() => setOpen(false)} className="text-[var(--color-ink)]">
                  Account ({session.user.name})
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-[var(--color-accent)]"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="text-[var(--color-ink)]">
                  Log in
                </Link>
                <Link href="/signup" onClick={() => setOpen(false)} className="text-[var(--color-accent)]">
                  Sign up
                </Link>
              </>
            )}
          </div>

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
