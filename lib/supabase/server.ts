import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// For Server Components (route handlers use lib/supabase/route.ts). Cookie writes and cache headers are dropped here:
// a Server Component cannot set headers, so proxy.ts (which sets both) is what refreshes the session.
export async function serverClient() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          /* called from a Server Component */
        }
      },
    },
  });
}
