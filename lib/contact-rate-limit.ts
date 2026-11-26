import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let contactRateLimiter: Ratelimit | undefined;
let fallbackContactRateLimiter: Ratelimit | undefined;

// Production and Preview share one Upstash database, so only Production may use
// the unprefixed keys.
export function contactRateLimitPrefix(isFallback: boolean): string {
  const prefix = isFallback
    ? "portfolio-contact-fallback"
    : "portfolio-contact";

  return process.env.VERCEL_ENV === "production" ? prefix : `preview-${prefix}`;
}

function createContactRateLimiter(isFallback: boolean): Ratelimit {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error(
      "Contact rate limiting is not configured: missing Upstash Redis credentials.",
    );
  }

  return new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(isFallback ? 1 : 5, "1 h"),
    prefix: contactRateLimitPrefix(isFallback),
  });
}

function getContactRateLimiter(isFallback: boolean): Ratelimit {
  if (isFallback) {
    fallbackContactRateLimiter ??= createContactRateLimiter(true);
    return fallbackContactRateLimiter;
  }

  contactRateLimiter ??= createContactRateLimiter(false);
  return contactRateLimiter;
}

export async function limitContactSubmission(
  identifier: string,
  isFallback = false,
) {
  return getContactRateLimiter(isFallback).limit(identifier);
}
