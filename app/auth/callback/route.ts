import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { isOutage, isRateLimited, safeNext } from "@/lib/auth/http";

export async function GET(req: NextRequest) {
  const { searchParams, origin } = req.nextUrl;
  const code = searchParams.get("code");
  const { supabase, withCookies } = routeClient(req);
  const bad = (reason = "callback") => NextResponse.redirect(new URL(`/sign-in?error=${reason}`, origin));
  if (!code) return bad();

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error && (isOutage(error) || isRateLimited(error))) return bad("unreachable");
  if (error || !data.user) return bad();

  const { data: p, error: profileError } = await adminClient().schema("learn").from("profiles").select("username").eq("user_id", data.user.id).maybeSingle();
  const isKnown = profileError || p?.username;
  const to = isKnown ? (safeNext(searchParams.get("next"), origin) ?? `${origin}/pathways`) : `${origin}/welcome`;
  return withCookies(NextResponse.redirect(to));
}
