import { NextResponse, type NextRequest } from "next/server";
import { emailFor } from "@/lib/auth/email-for";
import { fail, guardPost, HUMAN_FAILED, RATE_LIMITED, readBody, str } from "@/lib/auth/http";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { routeClient } from "@/lib/supabase/route";

const SAME_WAIT_MS = 1500;
const TOO_MANY_REQUESTS = "over_request_rate_limit";

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const body = await readBody(req);
  if (!(await verifyTurnstile(str(body.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  const sameWait = new Promise((resolve) => setTimeout(resolve, SAME_WAIT_MS));
  const email = await emailFor(str(body.identifier));
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${req.nextUrl.origin}/auth/callback` });
  if (error?.code === TOO_MANY_REQUESTS) return withCookies(fail(RATE_LIMITED, 429));
  if (error) console.error("password reset email not sent:", error.code ?? error.message);
  await sameWait;
  return withCookies(NextResponse.json({ ok: true }));
}
