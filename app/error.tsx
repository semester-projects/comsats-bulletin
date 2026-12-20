"use client";

import Link from "next/link";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section
      role="alert"
      className="py-12 max-w-[600px] border-t border-b hairline my-6"
    >
      <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
        Application error
      </p>
      <h1 className="mt-2 font-display text-[32px] leading-tight font-medium text-[var(--color-ink)]">
        This section could not load
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
        An unexpected error interrupted rendering. Your saved events are intact; retry the view or
        return to the front page.
      </p>
      {error.digest && (
        <p className="mt-3 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
          Reference digest: {error.digest}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-quiet">
          Return to front page
        </Link>
      </div>
    </section>
  );
}
