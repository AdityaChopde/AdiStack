import "server-only";
import { NextResponse } from "next/server";
import { getAdmin } from "./auth";

export const fail = (error: string, status: number, fields?: Record<string, string>) =>
  NextResponse.json({ error, fields }, { status });

/** Rejects cross-site writes. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients send no Origin and carry no victim cookies
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

export async function guard(req: Request) {
  if (!sameOrigin(req)) return fail("Cross-site request blocked", 403);
  if (!(await getAdmin())) return fail("Please sign in again", 401);
  return null;
}

// In-memory limiter: fine for one server process. Use Redis if you run several.
const hits = new Map<string, number[]>();
export function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

// Your reverse proxy must set x-real-ip, otherwise visitors can spoof it or share one bucket.
export const clientIp = (req: Request) =>
  req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "local";
