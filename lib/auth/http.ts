import { NextResponse } from "next/server";

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
export const HUMAN_FAILED = "Human check failed. Try again.";

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? b : {};
  } catch {
    return {};
  }
}
export const str = (v: unknown) => (typeof v === "string" ? v : "");

/** Only same-origin relative paths; anything else (absolute, protocol-relative, backslash tricks) is dropped. */
export const safeNext = (n: string | null): string | null => (n && /^\/(?![/\\])/.test(n) ? n : null);
