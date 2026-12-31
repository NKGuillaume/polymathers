import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth/current-user";
import { signInPath } from "@/lib/auth/sign-in-path";
import { fetchForLearner } from "@/lib/supabase/fetch-in-time";

export const APP_ROUTES = /^\/(today|pathways|lesson|review|practice|assessments|concepts|library|you|welcome)(\/|$)/;
const SERVER_ACTION_HEADER = "next-action";

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { fetch: fetchForLearner() },
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list, headers) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        Object.entries(headers).forEach(([k, v]) => res.headers.set(k, v));
      },
    },
  });
  const isSignedOut = await currentUser(supabase).then((user) => !user, () => false);
  const { pathname, search } = req.nextUrl;
  const isServerAction = req.method === "POST" && req.headers.has(SERVER_ACTION_HEADER);
  if (isSignedOut && APP_ROUTES.test(pathname) && !isServerAction) {
    const redirect = NextResponse.redirect(new URL(signInPath(pathname + search), req.url));
    res.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    res.headers.forEach((v, k) => {
      if (/^(cache-control|expires|pragma)$/i.test(k)) redirect.headers.set(k, v);
    });
    return redirect;
  }
  return res;
}

export const config = { matcher: ["/((?!(?:api|auth)(?:/|$)|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"] };
