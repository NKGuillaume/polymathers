import { NextResponse, type NextRequest } from "next/server";
import { fail, guardPost, isRateLimited, RATE_LIMITED, readBody, str } from "@/lib/auth/http";
import { cameFromResetLink } from "@/lib/auth/reset-session";
import { routeClient } from "@/lib/supabase/route";

const SESSION_ENDED = ["session_not_found", "session_expired", "user_not_found"];
const LINK_RAN_OUT = "That link has run out. Ask for a new one.";
const SAME_PASSWORD = "That's already your password. Choose a different one.";
const PASSWORD_MAX_BYTES = 72;
const TOO_LONG = "That password is too long. Keep it to 72 letters, numbers or symbols.";
const NOT_SAVED = "Couldn't save your new password. Try again.";

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const { data } = await supabase.auth.getClaims();
  if (!cameFromResetLink(data?.claims.amr)) return withCookies(fail(LINK_RAN_OUT, 401));

  const password = str((await readBody(req)).password);
  if (Buffer.byteLength(password) > PASSWORD_MAX_BYTES) return withCookies(fail(TOO_LONG, 400));
  const { error } = await supabase.auth.updateUser({ password });
  if (!error) return withCookies(NextResponse.json({ ok: true }));
  if (isRateLimited(error)) return withCookies(fail(RATE_LIMITED, 429));
  if (SESSION_ENDED.includes(error.code ?? "")) return withCookies(fail(LINK_RAN_OUT, 401));
  if (error.code === "same_password") return withCookies(fail(SAME_PASSWORD, 400));
  if (error.code === "weak_password") return withCookies(fail(error.message, 400));
  return withCookies(fail(NOT_SAVED, 500));
}
