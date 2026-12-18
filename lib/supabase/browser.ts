import { createBrowserClient } from "@supabase/ssr";

// Reads NEXT_PUBLIC_* directly (inlined at build); must not import lib/env.ts (server-only).
export const browserClient = () =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
