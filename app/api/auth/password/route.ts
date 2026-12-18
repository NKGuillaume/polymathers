import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { parseIdentifier } from "@/lib/auth/identify";
import { fail, guardPost, HUMAN_FAILED, isRateLimited, RATE_LIMITED, readBody, str } from "@/lib/auth/http";

const NO_SUCH_USER = "no-such-user@invalid.invalid"; // unknown users still pay for a real sign-in attempt (same timing, same 401)
const MIN_FAIL_MS = 400;

export async function POST(req: NextRequest) {
  const t0 = Date.now();
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  let email = NO_SUCH_USER;
  try {
    const id = parseIdentifier(str(b.identifier));
    if (id.kind === "email") email = id.email;
    else {
      const { data } = await adminClient().schema("learn").rpc("email_for_username", { p_username: id.username });
      if (typeof data === "string" && data) email = data;
    }
  } catch {
    /* malformed identifier: fall through to the placeholder */
  }

  // shortcut: server-side sign-in shares GoTrue's per-IP rate limit across all users; fine at invite scale, revisit if sign-ins exceed ~30 per 5 min
  const { error } = await supabase.auth.signInWithPassword({ email, password: str(b.password) });
  if (error) {
    if (isRateLimited(error)) return withCookies(fail(RATE_LIMITED, 429));
    // pad failures to a floor (+ jitter) so the unknown-user and wrong-password paths can't be told apart by timing
    await new Promise((r) => setTimeout(r, Math.max(0, MIN_FAIL_MS - (Date.now() - t0)) + Math.random() * 100));
    return withCookies(fail("Wrong email/username or password.", 401));
  }
  return withCookies(NextResponse.json({ ok: true }));
}
