import { NextResponse, type NextRequest } from "next/server";
import { exchangeCode } from "@/lib/auth/exchange-code";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";
import { safeNext } from "@/lib/auth/http";

export async function GET(req: NextRequest) {
  const { searchParams, origin } = req.nextUrl;
  const code = searchParams.get("code");
  const { supabase, withCookies } = routeClient(req);
  const bad = () => NextResponse.redirect(new URL("/sign-in?error=callback", origin));
  if (!code) return bad();

  const { data, error } = await exchangeCode(supabase, code, req.cookies.getAll().map((cookie) => cookie.name));
  if (error || !data.user) return bad();
  if ("redirectType" in data && data.redirectType === "recovery") return withCookies(NextResponse.redirect(`${origin}/new-password`));

  const { data: p } = await adminClient().schema("learn").from("profiles").select("username").eq("user_id", data.user.id).maybeSingle();
  const to = p?.username ? (safeNext(searchParams.get("next"), origin) ?? `${origin}/pathways`) : `${origin}/welcome`;
  return withCookies(NextResponse.redirect(to));
}
