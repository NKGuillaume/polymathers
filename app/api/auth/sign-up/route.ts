import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { serverEnv } from "@/lib/env";
import { clientIp, verifyTurnstile } from "@/lib/auth/turnstile";
import { parseUsername } from "@/lib/auth/identify";
import { fail, HUMAN_FAILED, readBody, str } from "@/lib/auth/http";

const CANT_CREATE = "Couldn't create that account. If you already have one, sign in.";

export async function POST(req: NextRequest) {
  if (!serverEnv().SIGNUPS_OPEN) return new NextResponse(null, { status: 404 });
  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken), clientIp(req)))) return fail(HUMAN_FAILED, 400);

  let username: string;
  try {
    username = parseUsername(str(b.username));
  } catch (e) {
    return fail((e as Error).message, 400);
  }

  const { supabase, withCookies } = routeClient(req);
  const { data, error } = await supabase.auth.signUp({ email: str(b.email).trim(), password: str(b.password) });
  if (error) return fail(error.code === "weak_password" ? error.message : CANT_CREATE, 400);
  // with email confirmation on, an existing address comes back as a fake user with no identities
  if (!data.user || data.user.identities?.length === 0) return fail(CANT_CREATE, 400);

  const admin = adminClient();
  const { error: perr } = await admin
    .schema("learn")
    .from("profiles")
    .insert({ user_id: data.user.id, username, verified_human: true });
  if (perr) {
    await admin.auth.admin.deleteUser(data.user.id); // don't orphan the auth user
    return perr.code === "23505" ? fail("That username is taken.", 409) : fail("Couldn't create that account. Try again.", 500);
  }
  return withCookies(NextResponse.json({ ok: true, needsConfirmation: !data.session }));
}
