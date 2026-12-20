import { NextResponse } from "next/server";
import { getAllEvents } from "@/lib/data";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const base = "https://comsats-bulletin.vercel.app";
  const events = getAllEvents();

  const items = events
    .map(
      (ev) => `    <item>
      <title>${escapeXml(ev.title)}</title>
      <link>${base}/events/${escapeXml(ev.id)}</link>
      <guid>${base}/events/${escapeXml(ev.id)}</guid>
      <description>${escapeXml(`${ev.summary} (${ev.date} · ${ev.venue})`)}</description>
      <category>${escapeXml(ev.category)}</category>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>COMSATS Bulletin — Islamabad Campus</title>
    <link>${base}</link>
    <description>Computer Science campus events, workshops, and society dispatches.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
