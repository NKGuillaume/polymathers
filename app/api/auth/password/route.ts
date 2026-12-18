import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { clientIp, verifyTurnstile } from "@/lib/auth/turnstile";
import { parseIdentifier } from "@/lib/auth/identify";
import { fail, HUMAN_FAILED, readBody, str } from "@/lib/auth/http";

const NO_SUCH_USER = "no-such-user@invalid.invalid"; // unknown users still pay for a real sign-in attempt (same timing, same 401)

export async function POST(req: NextRequest) {
  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken), clientIp(req)))) return fail(HUMAN_FAILED, 400);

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

  const { supabase, withCookies } = routeClient(req);
  const { error } = await supabase.auth.signInWithPassword({ email, password: str(b.password) });
  if (error) return fail("Wrong email/username or password.", 401);
  return withCookies(NextResponse.json({ ok: true }));
}
