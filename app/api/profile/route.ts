import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { clientIp, verifyTurnstile } from "@/lib/auth/turnstile";
import { parseUsername } from "@/lib/auth/identify";
import { fail, HUMAN_FAILED, readBody, str } from "@/lib/auth/http";

export async function POST(req: NextRequest) {
  const { supabase, withCookies } = routeClient(req);
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return fail("Sign in first.", 401);

  const b = await readBody(req);
  if (!(await verifyTurnstile(str(b.turnstileToken), clientIp(req)))) return fail(HUMAN_FAILED, 400);

  const timezone = str(b.timezone);
  if (!timezone) return fail("We don't recognise that time zone.", 400);
  let username: string | undefined;
  if (b.username !== undefined) {
    try {
      username = parseUsername(str(b.username));
    } catch (e) {
      return fail((e as Error).message, 400);
    }
  }

  // verified_human and timezone_changed_at are never read from the body
  const profiles = adminClient().schema("learn").from("profiles");
  const { data: existing, error: rerr } = await profiles.select("user_id").eq("user_id", auth.user.id).maybeSingle();
  if (rerr) return fail("Something went wrong. Try again.", 500);
  const row = { timezone, verified_human: true, ...(username !== undefined && { username }) };
  const { error } = existing
    ? await profiles.update(row).eq("user_id", auth.user.id)
    : await profiles.insert({ user_id: auth.user.id, ...row });

  if (error) {
    if (error.message.includes("timezone_change_too_soon")) return fail("You can change your time zone once a day.", 429);
    if (error.message.includes("invalid_timezone")) return fail("We don't recognise that time zone.", 400);
    if (error.code === "23505") return fail("That username is taken.", 409);
    return fail("Something went wrong. Try again.", 500);
  }
  return withCookies(NextResponse.json({ ok: true }));
}
