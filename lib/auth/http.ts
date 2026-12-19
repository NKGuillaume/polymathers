import { NextResponse, type NextRequest } from "next/server";

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
export const HUMAN_FAILED = "Human check failed. Try again.";
export const RATE_LIMITED = "Too many attempts. Try again in a few minutes.";
/** A failed password sign-in takes at least this long, so unknown users and wrong passwords time the same. */
export const MIN_FAIL_MS = 400;
/** Sign-up treats a returned user as created by this request only if created_at is at most this old (clock skew margin). */
export const SIGN_UP_FRESH_MS = 5000;

/** GoTrue rate limit (429 / over_*_rate_limit) must not be reported as a bad password. */
export const isRateLimited = (e: { status?: number; code?: string }) => e.status === 429 || /^over_.*rate_limit$/.test(e.code ?? "");

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? b : {};
  } catch {
    return {};
  }
}
export const str = (v: unknown) => (typeof v === "string" ? v : "");

/** CSRF guard for cookie-authenticated POSTs: JSON only, same-origin only. Returns a rejection or null. */
export function guardPost(req: NextRequest): NextResponse | null {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fail("Unsupported content type.", 415);
  if (req.headers.get("origin") !== req.nextUrl.origin) return fail("Forbidden.", 403);
  return null;
}

/**
 * Absolute same-origin URL for a `next` param, else null. Parsing (not a regex) matters: URL parsing strips tab/CR/LF and
 * normalises dot segments, so "/\t/evil.com" and "/.//evil.com" can become "//evil.com". Callers must redirect to the returned
 * absolute href and never re-parse a path.
 */
export function safeNext(n: string | null, origin: string): string | null {
  if (!n) return null;
  try {
    const u = new URL(n, origin);
    if (!u.href.startsWith(origin + "/") || u.origin !== origin || u.pathname.startsWith("//") || u.pathname.includes("\\")) return null;
    return u.href;
  } catch {
    return null;
  }
}
