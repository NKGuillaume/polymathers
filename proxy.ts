import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export const APP_ROUTES = /^\/(today|pathways|lesson|review|practice|assessments|concepts|library|you|welcome)(\/|$)/;

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list, headers) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        Object.entries(headers).forEach(([k, v]) => res.headers.set(k, v)); // no-store: never cache a response that sets session cookies
      },
    },
  });
  const { data } = await supabase.auth.getUser(); // refreshes the session cookie
  if (!data.user && APP_ROUTES.test(req.nextUrl.pathname)) {
    const redirect = NextResponse.redirect(new URL("/sign-in", req.url));
    res.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    res.headers.forEach((v, k) => {
      if (/^(cache-control|expires|pragma)$/i.test(k)) redirect.headers.set(k, v);
    });
    return redirect;
  }
  return res;
}

// api/ and auth/ excluded as whole segments, so /authors and /apiary stay covered
export const config = { matcher: ["/((?!(?:api|auth)(?:/|$)|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"] };
