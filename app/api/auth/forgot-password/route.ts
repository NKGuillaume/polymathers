import { after, NextResponse, type NextRequest } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { emailFor } from "@/lib/auth/email-for";
import { fail, guardPost, HUMAN_FAILED, RATE_LIMITED, readBody, str } from "@/lib/auth/http";
import { verifyTurnstile } from "@/lib/auth/turnstile";
import { routeClient } from "@/lib/supabase/route";

const SAME_WAIT_MS = 1500;
const NOT_SENT = "Couldn't send the link. Try again.";
const TOO_MANY_REQUESTS = "over_request_rate_limit";

type Problem = { message: string; code?: string; status?: number };

async function sendLink(supabase: SupabaseClient, identifier: string, redirectTo: string): Promise<Problem | null> {
  try {
    return (await supabase.auth.resetPasswordForEmail(await emailFor(identifier), { redirectTo })).error;
  } catch (error) {
    return { message: String(error) };
  }
}

export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const body = await readBody(req);
  if (!(await verifyTurnstile(str(body.turnstileToken)))) return withCookies(fail(HUMAN_FAILED, 400));

  const sending = sendLink(supabase, str(body.identifier), `${req.nextUrl.origin}/auth/callback`);
  after(async () => {
    const problem = await sending;
    if (problem) console.error("password reset email not sent:", problem.code ?? problem.message);
  });
  const sameWait = new Promise<null>((resolve) => setTimeout(resolve, SAME_WAIT_MS, null));
  const earlyProblem = await Promise.race([sending, sameWait]);
  await sameWait;
  if (earlyProblem?.code === TOO_MANY_REQUESTS) return withCookies(fail(RATE_LIMITED, 429));
  if (earlyProblem && !earlyProblem.status) return withCookies(fail(NOT_SENT, 503));
  return withCookies(NextResponse.json({ ok: true }));
}
