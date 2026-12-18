import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { serverEnv } from "@/lib/env";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { parseUsername } from "@/lib/auth/identify";
import { fail, guardPost, HUMAN_FAILED, readBody, str } from "@/lib/auth/http";

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return withCookies(fail("Sign in first.", 401));

  // D11: while public sign-up is closed, only invited emails may get a profile (and so verified_human, which unlocks AI)
  const env = serverEnv();
  if (!env.SIGNUPS_OPEN && !env.INVITED_EMAILS.includes((auth.user.email ?? "").toLowerCase()))
    return withCookies(fail("Polymathers isn't open yet. Ask for an invite.", 403));

  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  const timezone = str(b.timezone);
  if (!timezone) return withCookies(fail("We don't recognise that time zone.", 400));
  let username: string | undefined;
  if (b.username !== undefined) {
    try {
      username = parseUsername(str(b.username));
    } catch (e) {
      return withCookies(fail((e as Error).message, 400));
    }
  }

  // One atomic upsert (concurrent first submissions can't race into "taken"); verified_human and timezone_changed_at never come from the body.
  const { error } = await adminClient()
    .schema("learn")
    .from("profiles")
    .upsert({ user_id: auth.user.id, timezone, verified_human: true, ...(username !== undefined && { username }) }, { onConflict: "user_id" });

  if (error) {
    if (error.message.includes("timezone_change_too_soon")) return withCookies(fail("You can change your time zone once a day.", 429));
    if (error.message.includes("invalid_timezone")) return withCookies(fail("We don't recognise that time zone.", 400));
    if (error.code === "23505") return withCookies(fail("That username is taken.", 409));
    return withCookies(fail("Something went wrong. Try again.", 500));
  }
  return withCookies(NextResponse.json({ ok: true }));
}
