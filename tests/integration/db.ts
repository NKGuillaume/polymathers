import { execSync } from "node:child_process";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type BeforeWrite = (writeNumber: number) => Promise<void> | void;
export type BeforeRead = (address: string) => Promise<void> | void;

export function localDb(beforeWrite?: BeforeWrite, beforeRead?: BeforeRead): SupabaseClient {
  let url = process.env.SUPABASE_URL;
  let key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    let out: string;
    try {
      out = execSync("npx supabase status -o env", { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    } catch (e) {
      throw new Error(`Local Supabase stack is not running (start it with \`npx supabase start\`): ${(e as Error).message}`);
    }
    const get = (k: string) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(out)?.[1];
    url = get("API_URL");
    key = get("SERVICE_ROLE_KEY");
  }
  if (!url || !key) throw new Error("Could not determine local Supabase URL / service-role key");
  if (!/^https?:\/\/(127\.0\.0\.1|localhost)/.test(url)) throw new Error(`Refusing to run integration tests against non-local URL ${url}`);
  let writes = 0;
  const watchedFetch: typeof fetch = async (request, init) => {
    if (["GET", "HEAD"].includes(init?.method ?? "GET")) await beforeRead?.(String(request));
    else await beforeWrite?.(++writes);
    return fetch(request, init);
  };
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: watchedFetch } });
}
