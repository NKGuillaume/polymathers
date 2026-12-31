import { NextResponse, type NextRequest } from "next/server";

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
export const HUMAN_FAILED = "Human check failed. Try again.";
export const RATE_LIMITED = "Too many attempts. Try again in a few minutes.";
export const UNAVAILABLE = "We can't reach our servers right now. Try again in a few minutes.";
export const MIN_FAIL_MS = 400;
export const SIGN_UP_FRESH_MS = 5000;

export const isRateLimited = (e: { status?: number; code?: string }) => e.status === 429 || /^over_.*rate_limit$/.test(e.code ?? "");

const FIRST_SERVER_ERROR = 500;
const REQUEST_TIMEOUT = 408;
export const isOutage = (e: { status?: number }) => !e.status || e.status === REQUEST_TIMEOUT || e.status >= FIRST_SERVER_ERROR;

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? b : {};
  } catch {
    return {};
  }
}
export const str = (v: unknown) => (typeof v === "string" ? v : "");

export function guardPost(req: NextRequest): NextResponse | null {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return fail("Unsupported content type.", 415);
  if (req.headers.get("origin") !== req.nextUrl.origin) return fail("Forbidden.", 403);
  return null;
}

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

const AFTER_SIGN_IN = "/today";
const ANY_ORIGIN = "http://localhost";

export function pathAfterSignIn(asked: string | string[] | undefined): string {
  const safeUrl = typeof asked === "string" ? safeNext(asked, ANY_ORIGIN) : null;
  return safeUrl ? safeUrl.slice(ANY_ORIGIN.length) : AFTER_SIGN_IN;
}
