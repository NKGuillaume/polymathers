import { execSync, spawn } from "node:child_process";

const command = process.argv.slice(2).join(" ");
if (!command) throw new Error('usage: node local.mjs "<command>"');
const status = execSync("npx supabase status -o env", { encoding: "utf8" });
const get = (k) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(status)?.[1] ?? "";
const url = get("API_URL");
if (!/^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(url)) throw new Error(`verify needs the local Supabase stack, got "${url}"`);

const env = {
  ...process.env,
  SUPABASE_URL: url,
  NEXT_PUBLIC_SUPABASE_URL: url,
  SUPABASE_ANON_KEY: get("ANON_KEY"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: get("ANON_KEY"),
  SUPABASE_SERVICE_ROLE_KEY: get("SERVICE_ROLE_KEY"),
  AI_FAKE: "1",
  GRADER_MODEL: "fake",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
  TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
  SIGNUPS_OPEN: "true",
};
spawn(command, { env, stdio: "inherit", shell: true }).on("exit", (code) => process.exit(code ?? 1));
