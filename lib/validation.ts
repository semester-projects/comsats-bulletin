import { z } from "zod";

export const EVENT_CATEGORIES = [
  "Workshop",
  "Competition",
  "Seminar",
  "Hackathon",
] as const;

export function sanitizePlainText(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const rsvpSchema = z.object({
  eventId: z.string().trim().min(1, "Event ID is required"),
  studentName: z
    .string()
    .trim()
    .min(2, "Student name must be at least 2 characters")
    .max(80, "Student name must be 80 characters or fewer")
    .transform(sanitizePlainText),
  regNo: z
    .string()
    .trim()
    .regex(
      /^(SP|FA)\d{2}-[A-Z]{2,4}-\d{3}$/i,
      "Registration number must match COMSATS format (e.g. SP24-BCS-031)",
    )
    .transform((v) => v.toUpperCase()),
  note: z
    .string()
    .trim()
    .max(240, "Note must be 240 characters or fewer")
    .optional()
    .default("")
    .transform(sanitizePlainText),
});

export const createEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(6, "Title must be at least 6 characters")
    .max(110, "Title must be 110 characters or fewer")
    .transform(sanitizePlainText),
  category: z.enum(EVENT_CATEGORIES),
  society: z
    .string()
    .trim()
    .min(3, "Organizer society is required")
    .max(90, "Society name is too long")
    .transform(sanitizePlainText),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format"),
  time: z
    .string()
    .trim()
    .min(4, "Time range is required (e.g. 14:00 – 16:00)")
    .max(40, "Time range is too long")
    .transform(sanitizePlainText),
  venue: z
    .string()
    .trim()
    .min(3, "Campus venue is required")
    .max(100, "Venue name is too long")
    .transform(sanitizePlainText),
  seats: z.coerce
    .number()
    .int("Seat count must be a whole number")
    .min(5, "Minimum capacity is 5 seats")
    .max(500, "Maximum capacity is 500 seats"),
  speaker: z
    .string()
    .trim()
    .min(2, "Speaker or lead name is required")
    .max(90, "Speaker name is too long")
    .transform(sanitizePlainText),
  summary: z
    .string()
    .trim()
    .min(20, "Summary must be at least 20 characters")
    .max(260, "Summary must be 260 characters or fewer")
    .transform(sanitizePlainText),
  details: z
    .string()
    .trim()
    .min(25, "Details must be at least 25 characters")
    .max(1200, "Details must be 1200 characters or fewer")
    .transform(sanitizePlainText),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
