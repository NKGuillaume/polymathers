import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { parseIdentifier, type Identifier } from "@/lib/auth/identify";
import { fail, guardPost, HUMAN_FAILED, isOutage, isRateLimited, MIN_FAIL_MS, RATE_LIMITED, readBody, str, UNAVAILABLE } from "@/lib/auth/http";

const NO_SUCH_USER = "no-such-user@invalid.invalid";
const CONFIRM_RESENT = "Confirm your email first. We just sent you a new link. Check your spam folder too.";
const CONFIRM_FIRST = "Confirm your email first. Use the link we emailed you, or try again in a few minutes for a new one.";

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  let id: Identifier | null = null;
  try {
    id = parseIdentifier(str(b.identifier));
  } catch {
  }
  let email = id?.kind === "email" ? id.email : NO_SUCH_USER;
  if (id?.kind === "username") {
    const { data, error } = await adminClient().schema("learn").rpc("email_for_username", { p_username: id.username });
    if (error) return withCookies(fail(UNAVAILABLE, 503));
    if (typeof data === "string" && data) email = data;
  }

  const t0 = Date.now();
  const { error } = await supabase.auth.signInWithPassword({ email, password: str(b.password) });
  if (error) {
    if (isRateLimited(error)) return withCookies(fail(RATE_LIMITED, 429));
    if (isOutage(error)) return withCookies(fail(UNAVAILABLE, 503));
    if (error.code === "email_not_confirmed") {
      const { error: unsent } = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: `${req.nextUrl.origin}/auth/callback` } });
      return withCookies(fail(unsent ? CONFIRM_FIRST : CONFIRM_RESENT, 403));
    }
    await new Promise((r) => setTimeout(r, Math.max(0, MIN_FAIL_MS - (Date.now() - t0)) + Math.random() * 100));
    return withCookies(fail("Wrong email/username or password.", 401));
  }
  return withCookies(NextResponse.json({ ok: true }));
}
