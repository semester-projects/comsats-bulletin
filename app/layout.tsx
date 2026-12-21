import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import { getServerEdition } from "@/lib/data";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://comsats-bulletin.vercel.app"),
  title: "COMSATS Bulletin — Campus Events & Societies",
  description:
    "Department of Computer Science campus events, workshops, and technical society directory at COMSATS University Islamabad.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const edition = getServerEdition();

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* N6 Broadsheet Masthead */}
        <header className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-[13px] text-[var(--color-ink-muted)] font-mono-tab">
            <span>Islamabad Campus · Park Road</span>
            <span>{edition}</span>
          </div>

          <div className="double-rule mb-5" />

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-5 border-b hairline">
            <div>
              <Link
                href="/"
                className="font-display text-[32px] sm:text-[40px] leading-none tracking-[-0.02em] font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
              >
                COMSATS Bulletin
              </Link>
              <p className="mt-1.5 text-[14px] text-[var(--color-ink-secondary)]">
                Events, workshops, and technical society notices for Computer Science students
              </p>
            </div>

            <SiteNav />
          </div>
        </header>

        <main id="main-content" className="flex-1 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-6">
          {children}
        </main>

        {/* Ft1 Mast-headed Footer with Student Name & Registration Number */}
        <footer className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-8 mt-12">
          <div className="double-rule mb-5" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[var(--color-ink-secondary)]">
            <div>
              <p className="font-display text-[18px] font-medium text-[var(--color-ink)]">
                COMSATS Bulletin
              </p>
              <nav aria-label="Footer navigation" className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[var(--color-ink-muted)]">
                <Link href="/about" className="hover:text-[var(--color-ink)] whitespace-nowrap">About</Link>
                <Link href="/contact" className="hover:text-[var(--color-ink)] whitespace-nowrap">Contact</Link>
                <Link href="/privacy" className="hover:text-[var(--color-ink)] whitespace-nowrap">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-[var(--color-ink)] whitespace-nowrap">Terms</Link>
                <a href="/feed.xml" className="hover:text-[var(--color-ink)] whitespace-nowrap">RSS feed</a>
              </nav>
            </div>

            <div className="sm:text-right">
              <p className="font-medium text-[var(--color-ink)]">
                Hafiz Muhammad Noor · SP24-BCS-031
              </p>
              <p className="mt-0.5 font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
                Section BCS-6A · COMSATS University Islamabad
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
