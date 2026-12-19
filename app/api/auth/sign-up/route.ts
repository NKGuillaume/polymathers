import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { serverEnv } from "@/lib/env";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { parseUsername } from "@/lib/auth/identify";
import { fail, guardPost, HUMAN_FAILED, isRateLimited, RATE_LIMITED, readBody, SIGN_UP_FRESH_MS, str } from "@/lib/auth/http";

const CANT_CREATE = "Couldn't create that account. If you already have one, sign in.";

export async function POST(req: NextRequest) {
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

  const t0 = Date.now();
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
  // fail closed: an unparseable created_at (NaN) is "not ours"
  if (!data.user || data.user.identities?.length === 0 || !(Date.parse(data.user.created_at) >= t0 - SIGN_UP_FRESH_MS)) return fail(CANT_CREATE, 400);

  const admin = adminClient();
  const { error: perr } = await admin
    .schema("learn")
    .from("profiles")
    .insert({ user_id: data.user.id, username, verified_human: true });
  if (perr) {
    const nameTaken = perr.code === "23505" && perr.message.includes("profiles_username_lower");
    if (!nameTaken) return perr.code === "23505" ? fail(CANT_CREATE, 400) : fail("Couldn't create that account. Try again.", 500); // orphan auth user is fine: /welcome creates the profile later
    // delete only if this user has no profile (a double-click must not delete the account its first click created)
    const { data: row, error: serr } = await admin.schema("learn").from("profiles").select("user_id").eq("user_id", data.user.id).maybeSingle();
    if (serr) return fail("Couldn't create that account. Try again.", 500); // fail closed: can't prove the user is ours to delete
    if (row) return fail(CANT_CREATE, 400);
    const { error: derr } = await admin.auth.admin.deleteUser(data.user.id);
    if (derr) console.error("sign-up rollback failed for user", data.user.id);
    return fail("That username is taken.", 409);
  }
  return withCookies(NextResponse.json({ ok: true, needsConfirmation: !data.session }));
}
