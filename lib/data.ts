import fs from "node:fs";
import os from "node:os";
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
  createdAt?: string;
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

interface RuntimeState {
  events: CampusEvent[];
  rsvps: RsvpRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const RUNTIME_FILE = path.join(os.tmpdir(), "comsats-bulletin-state.json");

function readSeedEvents(): CampusEvent[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "events.json"), "utf8");
  return JSON.parse(raw) as CampusEvent[];
}

function loadState(): RuntimeState {
  try {
    if (fs.existsSync(RUNTIME_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(RUNTIME_FILE, "utf8")) as RuntimeState;
      if (Array.isArray(parsed.events) && Array.isArray(parsed.rsvps)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to seed data if temp store is unreadable
  }
  return {
    events: readSeedEvents(),
    rsvps: [],
  };
}

const globalState = globalThis as unknown as { __bulletinState?: RuntimeState };

function getState(): RuntimeState {
  if (!globalState.__bulletinState) {
    globalState.__bulletinState = loadState();
  }
  return globalState.__bulletinState;
}

function persistState(state: RuntimeState): void {
  globalState.__bulletinState = state;
  try {
    fs.writeFileSync(RUNTIME_FILE, JSON.stringify(state, null, 2), "utf8");
  } catch {
    // Keep in-memory state if filesystem is restricted
  }
}

export function getStoreMode(): "file-backed" | "memory" {
  try {
    fs.accessSync(os.tmpdir(), fs.constants.W_OK);
    return "file-backed";
  } catch {
    return "memory";
  }
}

export function getAllEvents(): CampusEvent[] {
  return [...getState().events].sort((a, b) => a.date.localeCompare(b.date));
}

export function getEventById(id: string): CampusEvent | undefined {
  return getState().events.find((ev) => ev.id === id);
}

export function createEvent(
  input: Omit<CampusEvent, "id" | "registered" | "featured" | "createdAt">,
): CampusEvent {
  const state = getState();
  const baseSlug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  const slug = state.events.some((e) => e.id === baseSlug)
    ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
    : baseSlug || `event-${Date.now().toString(36)}`;

  const created: CampusEvent = {
    ...input,
    id: slug,
    registered: 0,
    featured: false,
    createdAt: new Date().toISOString(),
  };
  persistState({
    ...state,
    events: [...state.events, created],
  });
  return created;
}

export function deleteEventById(id: string): boolean {
  const state = getState();
  const exists = state.events.some((ev) => ev.id === id);
  if (!exists) return false;
  persistState({
    events: state.events.filter((ev) => ev.id !== id),
    rsvps: state.rsvps.filter((r) => r.eventId !== id),
  });
  return true;
}

export function getAllSocieties(): CampusSociety[] {
  const raw = fs.readFileSync(path.join(DATA_DIR, "societies.json"), "utf8");
  return JSON.parse(raw) as CampusSociety[];
}

export function getServerEdition(): string {
  return process.env.CAMPUS_EDITION || "Fall 2026 — Islamabad Campus";
}

export function listRsvps(eventId?: string): RsvpRecord[] {
  const all = getState().rsvps;
  return eventId ? all.filter((r) => r.eventId === eventId) : [...all];
}

export function addRsvp(
  record: Omit<RsvpRecord, "id" | "createdAt">,
): { ok: true; record: RsvpRecord; seatsRemaining: number } | { ok: false; code: "NOT_FOUND" | "DUPLICATE" | "FULL"; message: string } {
  const state = getState();
  const evIndex = state.events.findIndex((e) => e.id === record.eventId);
  if (evIndex === -1) {
    return { ok: false, code: "NOT_FOUND", message: "Referenced event does not exist." };
  }

  const event = state.events[evIndex];
  const normalizedReg = record.regNo.toUpperCase();
  const duplicate = state.rsvps.some(
    (r) => r.eventId === record.eventId && r.regNo.toUpperCase() === normalizedReg,
  );
  if (duplicate) {
    return {
      ok: false,
      code: "DUPLICATE",
      message: `${normalizedReg} is already registered for this event.`,
    };
  }

  if (event.registered >= event.seats) {
    return {
      ok: false,
      code: "FULL",
      message: "All seats for this event are currently booked.",
    };
  }

  const entry: RsvpRecord = {
    ...record,
    regNo: normalizedReg,
    id: `rsvp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };

  const updatedEvents = state.events.map((ev, idx) =>
    idx === evIndex ? { ...ev, registered: ev.registered + 1 } : ev,
  );

  persistState({
    events: updatedEvents,
    rsvps: [entry, ...state.rsvps],
  });

  return {
    ok: true,
    record: entry,
    seatsRemaining: Math.max(0, event.seats - (event.registered + 1)),
  };
}

export function removeRsvpById(id: string): { ok: true; eventId: string } | { ok: false } {
  const state = getState();
  const target = state.rsvps.find((r) => r.id === id);
  if (!target) return { ok: false };

  const updatedEvents = state.events.map((ev) =>
    ev.id === target.eventId
      ? { ...ev, registered: Math.max(0, ev.registered - 1) }
      : ev,
  );

  persistState({
    events: updatedEvents,
    rsvps: state.rsvps.filter((r) => r.id !== id),
  });
  return { ok: true, eventId: target.eventId };
}
