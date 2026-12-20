# COMSATS Bulletin

Campus events, workshops, and technical society directory for Computer Science students at COMSATS University Islamabad. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Zod.

- **Live deployment:** https://comsats-bulletin.vercel.app
- **Author:** Hafiz Muhammad Noor (`SP24-BCS-031`, Section `BCS-6A`)
- **Course:** CSC337 Advanced Web Technologies

## Features

- **Real event publishing (`/submit`):** Create and publish campus events with client and server-side Zod validation, persisted to a file-backed runtime store (`/tmp` on serverless).
- **Interactive directory (`/`, `/events`):** Category tabs, saved-only bookmarks persisted in `localStorage`, URL-synced query filters, sort by date or open seats, and `/` keyboard focus shortcut.
- **Dynamic event pages (`/events/[id]`):** Live seat capacity tracking, duplicate registration prevention per COMSATS ID, instant RSVP cancellation, clipboard share, and `.ics` calendar export.
- **Organizer desk (`/admin`):** HMAC-signed `HttpOnly` cookie session authentication (`POST/DELETE /api/admin/session`), RSVP audit log, event deletion, and formula-safe CSV export (`GET /api/admin/export`).
- **Syndication & operations:** RSS 2.0 feed (`/feed.xml`), `sitemap.xml`, `robots.txt`, and runtime health check (`/api/health`).

## Security Controls

1. **HTTP Security Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`, `Permissions-Policy`, and `poweredByHeader: false`.
2. **Defense-in-Depth Route Handler Auth (`lib/admin-auth.ts`):** Every `/api/admin/*` and `DELETE /api/events/[id]` handler verifies either a signed `HttpOnly` session cookie or `Bearer` token with `crypto.timingSafeEqual` inside the handler itself.
3. **Strict Input Validation & Sanitization (`lib/validation.ts`, `lib/sanitize.ts`):** Zod schemas enforce COMSATS registration formats, length bounds, HTML angle-bracket stripping, and CSV formula-injection neutralization.
4. **Sliding-Window Rate Limiting (`lib/rate-limit.ts`):** Protects `POST /api/rsvp`, `POST /api/events`, and `POST /api/admin/session` with HTTP `429` + `Retry-After`.

## Local Setup

```bash
npm install
cp .env.example .env.local # or set CAMPUS_EDITION and BULLETIN_ADMIN_TOKEN
npm run dev
```

### Environment Variables (server-only, never committed)

| Variable | Description |
| --- | --- |
| `CAMPUS_EDITION` | Edition label rendered in the masthead and API metadata |
| `BULLETIN_ADMIN_TOKEN` | Secret token required for `/admin` sign-in and admin API endpoints |

## Verification

```bash
node --test tests/bulletin.test.mjs
npm run build
```
