import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { defineConfig } from "@playwright/test";

// Local stack keys come from `supabase status` at run time (never committed). Workers re-load this file and inherit
// the runner's env, so the status call and the password are made once per run.
const status = (process.env.E2E_SUPABASE_STATUS ??= execSync("npx supabase status -o env", { encoding: "utf8" }));
const get = (k: string) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(status)?.[1] ?? "";
const url = get("API_URL");
if (!/^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(url)) throw new Error(`e2e needs the local Supabase stack, got "${url}"`);
// throwaway local users: a fresh password per run unless one is given
process.env.E2E_PASSWORD ||= `e2e-${randomUUID()}`;

export default defineConfig({
  testDir: "e2e",
  globalSetup: "./e2e/global-setup.ts",
  use: { baseURL: "http://localhost:3100" },
  // :3000 belongs to another app. Never reuse: a hand-started :3100 server would skip this env (fails loudly if :3100 is busy)
  webServer: {
    // the production build: what learners get, and no page is compiled while a test waits for it
    command: "npm run build && npm start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      SUPABASE_URL: url,
      NEXT_PUBLIC_SUPABASE_URL: url,
      SUPABASE_ANON_KEY: get("ANON_KEY"),
      NEXT_PUBLIC_SUPABASE_ANON_KEY: get("ANON_KEY"),
      SUPABASE_SERVICE_ROLE_KEY: get("SERVICE_ROLE_KEY"),
      AI_FAKE: "1",
      TUTOR_MODEL: "fake",
      GRADER_MODEL: "fake",
      EMBED_MODEL: "fake",
      // Cloudflare's documented always-pass Turnstile test keys (public)
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
      TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
      SIGNUPS_OPEN: "true",
    },
  },
});
