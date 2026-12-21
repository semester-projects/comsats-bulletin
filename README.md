# COMSATS Bulletin

Newspaper-styled campus events, workshops, and technical society publication for Computer Science students at COMSATS University Islamabad. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Better Auth, Drizzle ORM (`@libsql/client`), and Zod.

- **Live deployment:** https://comsats-bulletin.vercel.app
- **Author:** Hafiz Muhammad Noor (`SP24-BCS-031`, Section `BCS-6A`)
- **Course:** CSC337 Advanced Web Technologies

## Features

- **Broadsheet Editorial UI:** Warm newsprint palette (`#f7f4ee`), `Newsreader` display serif, `IBM Plex Sans` body, `IBM Plex Mono` tabular figures, double-rule masthead, and responsive single-column mobile layout.
- **Authentication & Accounts (`better-auth` + Drizzle SQLite/libSQL):** Sign up (`/signup`), log in (`/login`), log out, email verification (`/verify-email`), forgot/reset password (`/forgot-password`, `/reset-password`), and DAL-protected account settings (`/account`).
- **Campus Bulletin & Publishing:** Front page (`/`), filterable directory (`/events`), dynamic event dispatches (`/events/[id]`) with live seat capacity bars, duplicate RSVP prevention, RSVP cancellation, `.ics` calendar export, and event publishing (`/submit`).
- **Organizer Desk & Operations:** Role/token-gated `/admin` audit table + CSV export, `/about`, validated `/contact` form, `/privacy`, `/terms`, RSS 2.0 (`/feed.xml`), `sitemap.xml`, `robots.txt`, and `/api/health`.

## Security Controls

1. **HTTP Security Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`, `Permissions-Policy`, and `poweredByHeader: false`.
2. **Defense-in-Depth Auth (`lib/dal.ts`, `lib/admin-auth.ts`):** Server-side session verification in the Data Access Layer and Route Handlers (protects against CVE-2025-29927 middleware bypass).
3. **Validation & Sanitization (`lib/validation.ts`, `lib/sanitize.ts`):** Zod schemas, HTML angle-bracket stripping, and CSV formula-injection neutralization.
4. **Rate Limiting (`lib/rate-limit.ts`):** Sliding-window limits on `/api/rsvp`, `/api/events`, `/api/contact`, and `/api/admin/session` returning HTTP `429` + `Retry-After`.

## Local Setup & Migrations

```bash
npm install
cp .env.example .env.local
npx tsx db/migrate.ts # or automatically applied on first request
npm run dev
```

### Production Environment Variables (Vercel)

| Variable | Required | Purpose |
| --- | --- | --- |
| `CAMPUS_EDITION` | Yes | Server-rendered edition label in masthead & API |
| `BULLETIN_ADMIN_TOKEN` | Yes | Organizer desk & admin API authentication secret |
| `BETTER_AUTH_SECRET` | Yes | >= 32-char secret signing Better Auth sessions |
| `BETTER_AUTH_URL` | Yes | Canonical deployment URL (`https://comsats-bulletin.vercel.app`) |
| `DATABASE_URL` | Optional | Turso/libSQL URL (`libsql://...`); falls back to local/tmp SQLite |
| `DATABASE_AUTH_TOKEN` | Optional | Turso auth token when using remote libSQL |
| `RESEND_API_KEY` | Optional | Transactional email key for verification/reset links |

## Verification

```bash
npm run build
node --test tests/bulletin.test.mjs
node --test tests/e2e.test.mjs
```
