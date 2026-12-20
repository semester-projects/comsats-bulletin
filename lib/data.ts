import fs from "node:fs";
import path from "node:path";

export interface CampusEvent {
  id: string;
  title: string;
  category: "Workshop" | "Competition" | "Seminar" | "Hackathon";
  society: string;
  date: string;
  time: string;
  venue: string;
  seats: number;
  registered: number;
  speaker: string;
  summary: string;
  details: string;
  featured: boolean;
}

export interface CampusSociety {
  slug: string;
  name: string;
  focus: string;
  founded: number;
  members: number;
  lead: string;
  meetingDay: string;
  description: string;
}

export interface RsvpRecord {
  id: string;
  eventId: string;
  studentName: string;
  regNo: string;
  note: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");

export function getAllEvents(): CampusEvent[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "events.json"), "utf8");
  return JSON.parse(raw) as CampusEvent[];
}

export function getEventById(id: string): CampusEvent | undefined {
  return getAllEvents().find((ev) => ev.id === id);
}

export function getAllSocieties(): CampusSociety[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "societies.json"), "utf8");
  return JSON.parse(raw) as CampusSociety[];
}

export function getServerEdition(): string {
  return process.env.CAMPUS_EDITION || "Fall 2026 — Local Development Edition";
}

// In-memory store for RSVP submissions during runtime
const globalStore = globalThis as unknown as { __bulletinRsvps?: RsvpRecord[] };
if (!globalStore.__bulletinRsvps) {
  globalStore.__bulletinRsvps = [
    {
      id: "rsvp-1001",
      eventId: "nextjs-app-router-clinic",
      studentName: "Hafiz Muhammad Noor",
      regNo: "SP24-BCS-031",
      note: "Bringing sample App Router project for profiling.",
      createdAt: "2026-10-28T09:15:00.000Z",
    },
  ];
}

export function listRsvps(eventId?: string): RsvpRecord[] {
  const all = globalStore.__bulletinRsvps ?? [];
  return eventId ? all.filter((r) => r.eventId === eventId) : all;
}

export function addRsvp(record: Omit<RsvpRecord, "id" | "createdAt">): RsvpRecord {
  const entry: RsvpRecord = {
    ...record,
    id: `rsvp-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  };
  globalStore.__bulletinRsvps!.unshift(entry);
  return entry;
}
