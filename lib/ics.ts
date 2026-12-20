import type { CampusEvent } from "@/lib/data";

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function parseTimeRange(dateStr: string, timeRange: string): { start: string; end: string } {
  const ymd = dateStr.replace(/-/g, "");
  const matches = timeRange.match(/(\d{1,2}):(\d{2})/g);
  const formatHm = (hm: string) => {
    const [h, m] = hm.split(":");
    return `${h.padStart(2, "0")}${m.padStart(2, "0")}00`;
  };
  const startHm = matches?.[0] ? formatHm(matches[0]) : "140000";
  const endHm = matches?.[1] ? formatHm(matches[1]) : "160000";
  return { start: `${ymd}T${startHm}`, end: `${ymd}T${endHm}` };
}

export function buildEventIcs(event: CampusEvent): string {
  const { start, end } = parseTimeRange(event.date, event.time);
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//COMSATS Bulletin//Islamabad Campus//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@comsats-bulletin.vercel.app`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Karachi:${start}`,
    `DTEND;TZID=Asia/Karachi:${end}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `LOCATION:${escapeIcs(event.venue)}`,
    `DESCRIPTION:${escapeIcs(`${event.summary} — Hosted by ${event.society}. Speaker: ${event.speaker}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
