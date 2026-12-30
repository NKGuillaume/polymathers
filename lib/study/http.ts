import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { routeClient } from "@/lib/supabase/route";

export async function learner(req: NextRequest) {
  const { supabase, withCookies } = routeClient(req);
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return { error: withCookies(NextResponse.json({ error: "Sign in first." }, { status: 401 })) };
  }
  return { id: data.user.id, withCookies };
}

export function send(withCookies: (res: NextResponse) => NextResponse, body: unknown, status = 200) {
  return withCookies(NextResponse.json(body, { status, headers: { "cache-control": "no-store" } }));
}
