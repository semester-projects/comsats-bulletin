import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import { getServerEdition } from "@/lib/data";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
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
  title: "COMSATS Bulletin — Campus News, Events & Societies",
  description:
    "Department of Computer Science campus events, workshops, and technical society portal at COMSATS University Islamabad.",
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
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Clean Editorial Portal Header */}
        <header className="w-full bg-[var(--color-surface)] border-b hairline">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Link
                  href="/"
                  className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.03em] text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors whitespace-nowrap"
                >
                  COMSATS<span className="text-[var(--color-accent)]">BULLETIN</span>
                </Link>
                <span className="hidden xl:inline-block h-4 w-px bg-[var(--color-rule)]" aria-hidden="true" />
                <span className="hidden xl:inline-block font-mono-tab text-[12px] text-[var(--color-ink-muted)]">
                  {edition}
                </span>
              </div>

              <SiteNav />
            </div>
          </div>
        </header>

        <main id="main-content" className="flex-1 w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-8">
          {children}
        </main>

        {/* Deep Forest-Green Editorial Portal Footer (SportsReel DNA) */}
        <footer className="w-full bg-[var(--color-accent)] text-[#eef4f2] mt-16 overflow-hidden">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-12 pb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-10 border-b border-white/15">
              <div>
                <h2 className="font-display text-[30px] sm:text-[36px] font-semibold tracking-[-0.02em] text-white">
                  Campus Dispatch
                </h2>
                <p className="mt-1 text-[14px] text-white/75 max-w-[52ch]">
                  Create a reader account to track event RSVPs, or subscribe via the live RSS feed.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/signup" className="btn-hero-light">
                  Create reader account
                </Link>
                <a
                  href="/feed.xml"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-white/25 text-[14px] font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  RSS feed
                </a>
              </div>
            </div>

            <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[14px]">
              <div>
                <p className="font-display text-[18px] font-bold tracking-[-0.02em] text-white">
                  COMSATS BULLETIN
                </p>
                <p className="mt-2 text-[13px] text-white/70 leading-relaxed">
                  Computer Science campus events, workshops, and technical society notices at
                  COMSATS University Islamabad.
                </p>
                <p className="mt-4 font-mono-tab text-[12px] text-white/90">
                  Hafiz Muhammad Noor · SP24-BCS-031
                </p>
                <p className="text-[12px] text-white/65 font-mono-tab">
                  Section BCS-6A · CSC337
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold text-white mb-3">Sections</h3>
                <ul className="space-y-2 text-[13px] text-white/75">
                  <li><Link href="/" className="hover:text-white">Front page</Link></li>
                  <li><Link href="/events" className="hover:text-white">Events directory</Link></li>
                  <li><Link href="/societies" className="hover:text-white">Student societies</Link></li>
                  <li><Link href="/submit" className="hover:text-white">Publish event</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold text-white mb-3">Account &amp; Desk</h3>
                <ul className="space-y-2 text-[13px] text-white/75">
                  <li><Link href="/login" className="hover:text-white">Log in</Link></li>
                  <li><Link href="/signup" className="hover:text-white">Sign up</Link></li>
                  <li><Link href="/account" className="hover:text-white">Account settings</Link></li>
                  <li><Link href="/admin" className="hover:text-white">Organizer desk</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-semibold text-white mb-3">Publication</h3>
                <ul className="space-y-2 text-[13px] text-white/75">
                  <li><Link href="/about" className="hover:text-white">About us</Link></li>
                  <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                  <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[12px] text-white/65">
              <span>COMSATS University Islamabad · Park Road Campus</span>
              <span>Hafiz Muhammad Noor (SP24-BCS-031)</span>
            </div>
          </div>

          {/* Oversized subtle broadsheet watermark */}
          <div
            aria-hidden="true"
            className="select-none pointer-events-none font-display font-bold text-center text-[clamp(44px,9vw,128px)] leading-[0.82] tracking-[-0.04em] text-white/[0.06] pb-2"
          >
            COMSATS BULLETIN
          </div>
        </footer>
      </body>
    </html>
  );
}
