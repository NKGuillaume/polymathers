import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";
import { fetchForLearner } from "./fetch-in-time";

export function routeClient(req: NextRequest) {
  const pending: { name: string; value: string; options: CookieOptions }[] = [];
  const headers: Record<string, string> = {};
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { fetch: fetchForLearner() },
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list, h) => {
        pending.push(...list);
        Object.assign(headers, h);
      },
    },
  });
  const withCookies = <T extends NextResponse>(res: T): T => {
    pending.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
    Object.entries(headers).forEach(([k, v]) => res.headers.set(k, v));
    return res;
  };
  return { supabase, withCookies };
}
