// npm run publish:content -- --target local|remote [--content <dir>] [--allow-draft]
// local: uses the local Supabase stack. remote: credentials from .env.local ONLY (the shell environment is ignored);
// prints the plan and needs "yes" on stdin.
// A failed publish is not rolled back: resume it by re-running (every write is an idempotent upsert).
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { parseEnv } from "node:util";
import { createClient } from "@supabase/supabase-js";
import { loadContent, ContentError } from "../lib/content/load";
import { plan, publish } from "../lib/content/publish";

const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
};

async function main() {
  const target = arg("--target");
  if (target !== "local" && target !== "remote") throw new Error("usage: publish:content -- --target local|remote [--content <dir>] [--allow-draft]");
  const allowDraft = process.argv.includes("--allow-draft");

  let url: string | undefined;
  let key: string | undefined;
  if (target === "local") {
    const out = execSync("npx supabase status -o env", { encoding: "utf8" });
    const get = (k: string) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(out)?.[1];
    url = get("API_URL");
    key = get("SERVICE_ROLE_KEY");
    process.env.SUPABASE_URL = url;
    process.env.SUPABASE_SERVICE_ROLE_KEY = key;
    process.env.SUPABASE_ANON_KEY ||= get("ANON_KEY");
    // no OpenAI key locally: use deterministic fake embeddings
    if (!process.env.OPENAI_API_KEY) process.env.AI_FAKE = "1";
    for (const k of ["TUTOR_MODEL", "GRADER_MODEL", "EMBED_MODEL", "TURNSTILE_SECRET_KEY"]) process.env[k] ||= "unused";
  } else {
    const file = path.resolve(process.cwd(), ".env.local");
    if (!fs.existsSync(file)) throw new Error(".env.local not found: remote credentials are read from it only");
    const env = parseEnv(fs.readFileSync(file, "utf8"));
    url = env.SUPABASE_URL;
    key = env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must both be set in .env.local");
    // the embed provider reads process.env: make it match .env.local, not the shell
    Object.assign(process.env, env);
    // publishing never serves pages or checks Turnstile: these are required by the app env, not by publish
    for (const k of ["SUPABASE_ANON_KEY", "TURNSTILE_SECRET_KEY"]) process.env[k] ||= "unused";
  }
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");

  const root = path.resolve(process.cwd(), arg("--content") ?? "content");
  console.log(`Target: ${target} (${new URL(url).host})\nContent root: ${root}`);
  const tree = loadContent(root);
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

  const p = await plan(tree, db);
  console.log("Plan:", p.counts);
  console.log(p.toDraft.length ? `Lessons to be drafted: ${p.toDraft.join(", ")}` : "Lessons to be drafted: none");
  console.log(p.orphans.length ? `ORPHANS (publish will fail): ${p.orphans.join(", ")}` : "Orphan check: ok");
  if (p.toDraft.length && !allowDraft) throw new Error("draft_requires_flag: re-run with --allow-draft to draft the lessons above; nothing was written");

  if (target === "remote") {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const answer = await new Promise<string | null>((resolve) => {
      rl.once("close", () => resolve(null)); // stdin closed before an answer
      rl.question('Type "yes" to publish: ').then(resolve);
    });
    rl.close();
    if (answer === null) { console.error("Aborted: no confirmation."); process.exit(1); }
    if (answer !== "yes") { console.log("Aborted."); return; }
  }
  const report = await publish(tree, db, { embed: true, allowDraft, expectPlan: p });
  console.log(report);
  console.log("If this had failed midway, re-run the same command to resume.");
}

main().catch((e) => {
  console.error(e instanceof ContentError ? `Content invalid:\n${e.message}` : e);
  process.exit(1);
});
