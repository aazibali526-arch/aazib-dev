const MINUTE_WINDOW_MS = 60_000;
const DAY_WINDOW_MS = 86_400_000;
const MAX_REQUESTS_PER_MINUTE = 8;
const MAX_REQUESTS_PER_DAY = 80;
const MAX_TRACKED_IPS = 2000;

interface IpBucket {
  minuteHits: number[];
  dayHits: number[];
}

// Note: In-memory rate limiting is best-effort on serverless platforms because
// each warm instance maintains its own Map. Pair this with a Vercel Firewall
// rate-limit rule on /api/chat for edge-level enforcement.
const buckets = new Map<string, IpBucket>();

function pruneStaleEntries(now: number): void {
  if (buckets.size < MAX_TRACKED_IPS) return;
  for (const [ip, bucket] of buckets) {
    const recentDay = bucket.dayHits.filter((ts) => now - ts < DAY_WINDOW_MS);
    if (recentDay.length === 0) {
      buckets.delete(ip);
    } else {
      bucket.dayHits = recentDay;
      bucket.minuteHits = bucket.minuteHits.filter(
        (ts) => now - ts < MINUTE_WINDOW_MS,
      );
    }
  }
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export function checkRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();
  pruneStaleEntries(now);

  const existing = buckets.get(ip) ?? { minuteHits: [], dayHits: [] };
  const minuteHits = existing.minuteHits.filter(
    (ts) => now - ts < MINUTE_WINDOW_MS,
  );
  const dayHits = existing.dayHits.filter((ts) => now - ts < DAY_WINDOW_MS);

  if (
    minuteHits.length >= MAX_REQUESTS_PER_MINUTE ||
    dayHits.length >= MAX_REQUESTS_PER_DAY
  ) {
    buckets.set(ip, { minuteHits, dayHits });
    return { allowed: false };
  }

  minuteHits.push(now);
  dayHits.push(now);
  buckets.set(ip, { minuteHits, dayHits });
  return { allowed: true };
}
