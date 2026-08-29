// Minimal in-memory rate limiter.
//
// Good enough for a low-traffic contact form on a single server
// instance (e.g. a single Vercel serverless region with low volume).
// If this site gets meaningful traffic or runs across multiple
// regions/instances, swap this for a shared store (Upstash Redis is
// the common pairing with Vercel) since in-memory state doesn't
// share across serverless invocations reliably.

type Bucket = {count: number; resetAt: number}

const buckets = new Map<string, Bucket>()

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS = 5 // per window, per IP

export function checkRateLimit(identifier: string): {allowed: boolean; remaining: number} {
  const now = Date.now()
  const existing = buckets.get(identifier)

  if (!existing || now > existing.resetAt) {
    buckets.set(identifier, {count: 1, resetAt: now + WINDOW_MS})
    return {allowed: true, remaining: MAX_REQUESTS - 1}
  }

  if (existing.count >= MAX_REQUESTS) {
    return {allowed: false, remaining: 0}
  }

  existing.count += 1
  return {allowed: true, remaining: MAX_REQUESTS - existing.count}
}
