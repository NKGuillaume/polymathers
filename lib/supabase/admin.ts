import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env";
import { fetchInTime } from "./fetch-in-time";

let client: SupabaseClient | undefined;
export function adminClient(): SupabaseClient {
  const e = serverEnv();
  return (client ??= createClient(e.SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, {
    global: { fetch: fetchInTime },
    auth: { persistSession: false, autoRefreshToken: false },
  }));
}
