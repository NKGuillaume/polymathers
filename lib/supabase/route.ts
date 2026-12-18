import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";

/** SSR client for route handlers: reads the request's cookies, collects writes, and `withCookies` copies them onto the response. */
export function routeClient(req: NextRequest) {
  const pending: { name: string; value: string; options: CookieOptions }[] = [];
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => void pending.push(...list),
    },
  });
  const withCookies = <T extends NextResponse>(res: T): T => {
    pending.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
    return res;
  };
  return { supabase, withCookies };
}
