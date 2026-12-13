import { getCloudflareContext } from "@opennextjs/cloudflare";

type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

export async function cloudflareRateLimit(
  key: string,
  scope: "form" | "login",
  delta = 1,
): Promise<boolean> {
  const { env } = await getCloudflareContext({ async: true });
  const limiter =
    scope === "form"
      ? env.INNOV_FORM_RATE_LIMITER
      : env.INNOV_LOGIN_RATE_LIMITER;
  const result = await limiter.limit({ key, delta });
  return result.success;
}

/**
 * Respaldo local por instancia; la limitación distribuida vive en Cloudflare.
 */
export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
): { ok: boolean; retryAfter: number; remaining: number } {
  const now = Date.now();

  if (buckets.size > 5000) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(bucketKey);
    }
  }

  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0, remaining: limit - 1 };
  }

  current.count += 1;

  if (current.count > limit) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
      remaining: 0,
    };
  }

  return { ok: true, retryAfter: 0, remaining: limit - current.count };
}
