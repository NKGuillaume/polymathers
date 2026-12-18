import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";

/**
 * SSR client for route handlers: reads the request's cookies, collects writes (and the no-store cache headers
 * that must accompany them). Wrap EVERY response, errors included, in `withCookies` so a refreshed session is never dropped.
 */
export function routeClient(req: NextRequest) {
  const pending: { name: string; value: string; options: CookieOptions }[] = [];
  const headers: Record<string, string> = {};
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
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
