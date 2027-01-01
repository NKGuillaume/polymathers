import { NextResponse, type NextRequest } from "next/server";
import { fail, guardPost, HUMAN_FAILED, isOutage, isRateLimited, RATE_LIMITED, readBody, str, UNAVAILABLE } from "@/lib/auth/http";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { routeClient } from "@/lib/supabase/route";

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const body = await readBody(req);
  const email = str(body.email).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail("Enter a valid email address.", 400);
  if (!(await verifyTurnstile(str(body.turnstileToken)))) return fail(HUMAN_FAILED, 400);
  const { supabase, withCookies } = routeClient(req);
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${req.nextUrl.origin}/auth/callback` });
  if (error && isRateLimited(error)) return fail(RATE_LIMITED, 429);
  if (error && isOutage(error)) return fail(UNAVAILABLE, 503);
  return withCookies(NextResponse.json({ ok: true }));
}
