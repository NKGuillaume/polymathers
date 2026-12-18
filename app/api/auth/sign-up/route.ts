import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { serverEnv } from "@/lib/env";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { parseUsername } from "@/lib/auth/identify";
import { fail, guardPost, HUMAN_FAILED, isRateLimited, RATE_LIMITED, readBody, str } from "@/lib/auth/http";

const CANT_CREATE = "Couldn't create that account. If you already have one, sign in.";

export async function POST(req: NextRequest) {
  const t0 = Date.now();
  if (!serverEnv().SIGNUPS_OPEN) return new NextResponse(null, { status: 404 });
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  let username: string;
  try {
    username = parseUsername(str(b.username));
  } catch (e) {
    return withCookies(fail((e as Error).message, 400));
  }
  const email = str(b.email).trim();
  if (/@invalid\.invalid$/i.test(email)) return withCookies(fail(CANT_CREATE, 400)); // sentinel domain used for unknown-user sign-ins

  const { data, error } = await supabase.auth.signUp({
    email,
    password: str(b.password),
    options: { emailRedirectTo: `${req.nextUrl.origin}/auth/callback` },
  });
  if (error) {
    if (isRateLimited(error)) return withCookies(fail(RATE_LIMITED, 429));
    return withCookies(fail(error.code === "weak_password" ? error.message : CANT_CREATE, 400));
  }
  // An existing address comes back either as a fake user with no identities, or (unconfirmed account) as the REAL
  // existing user, possibly another app's. Not created by this request: touch nothing, forward no cookies.
  if (!data.user || data.user.identities?.length === 0 || Date.parse(data.user.created_at) < t0 - 5000) return fail(CANT_CREATE, 400);

  const admin = adminClient();
  const { error: perr } = await admin
    .schema("learn")
    .from("profiles")
    .insert({ user_id: data.user.id, username, verified_human: true });
  if (perr) {
    // a primary-key conflict means this user already has a profile: not ours to delete
    if (perr.code === "23505" && !perr.message.includes("profiles_username_lower")) return fail(CANT_CREATE, 400);
    const { error: derr } = await admin.auth.admin.deleteUser(data.user.id); // rollback: only ever a user created by this request
    if (derr) console.error("sign-up rollback failed for user", data.user.id);
    return perr.code === "23505" ? fail("That username is taken.", 409) : fail("Couldn't create that account. Try again.", 500);
  }
  return withCookies(NextResponse.json({ ok: true, needsConfirmation: !data.session }));
}
