import type { MetadataRoute } from "next";
import { getAllEvents } from "@/lib/data";

const BASE = "https://comsats-bulletin.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const events = getAllEvents();
  const now = new Date();

  return [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/events`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/societies`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/submit`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    ...events.map((ev) => ({
      url: `${BASE}/events/${ev.id}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
  ];
}
