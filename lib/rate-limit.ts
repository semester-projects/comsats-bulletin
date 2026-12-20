interface Bucket {
  count: number;
  resetAt: number;
}

export const RATE_LIMIT_PRESETS = {
  rsvp: { limit: 5, windowMs: 60_000 },
  createEvent: { limit: 6, windowMs: 60_000 },
  adminLogin: { limit: 5, windowMs: 60_000 },
} as const;

const store = globalThis as unknown as { __rateBuckets?: Map<string, Bucket> };
if (!store.__rateBuckets) {
  store.__rateBuckets = new Map<string, Bucket>();
}

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000,
): { allowed: boolean; remaining: number; retryAfterSeconds: number; resetAt: number } {
  const now = Date.now();
  const buckets = store.__rateBuckets!;
  const current = buckets.get(key);

  if (!current || now >= current.resetAt) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0, resetAt };
  }

  if (current.count >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSeconds, resetAt: current.resetAt };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: limit - current.count,
    retryAfterSeconds: 0,
    resetAt: current.resetAt,
  };
}
