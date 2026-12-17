// npm run publish:content -- --target local|remote
// local: uses the local Supabase stack. remote: credentials from .env.local only; prints the plan, needs "yes" on stdin.
import { execSync } from "node:child_process";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { createClient } from "@supabase/supabase-js";
import { loadContent, ContentError } from "../lib/content/load";
import { plan, publish } from "../lib/content/publish";

async function main() {
  const i = process.argv.indexOf("--target");
  const target = i > 0 ? process.argv[i + 1] : undefined;
  if (target !== "local" && target !== "remote") throw new Error("usage: publish:content -- --target local|remote");

  if (target === "local") {
    const out = execSync("npx supabase status -o env", { encoding: "utf8" });
    const get = (k: string) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(out)?.[1];
    process.env.SUPABASE_URL = get("API_URL");
    process.env.SUPABASE_SERVICE_ROLE_KEY = get("SERVICE_ROLE_KEY");
    process.env.SUPABASE_ANON_KEY ||= get("ANON_KEY");
    // no OpenAI key locally: use deterministic fake embeddings
    if (!process.env.OPENAI_API_KEY) process.env.AI_FAKE = "1";
    for (const k of ["TUTOR_MODEL", "GRADER_MODEL", "EMBED_MODEL", "TURNSTILE_SECRET_KEY"]) process.env[k] ||= "unused";
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");

  const tree = loadContent(path.resolve(process.cwd(), "content"));
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

  if (target === "remote") {
    const p = await plan(tree, db);
    console.log(`Target: ${url}\nPlan:`, p.counts);
    console.log(p.orphans.length ? `ORPHANS (publish will fail): ${p.orphans.join(", ")}` : "Orphan check: ok");
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const answer = await rl.question('Type "yes" to publish: ');
    rl.close();
    if (answer !== "yes") { console.log("Aborted."); return; }
  }
  const report = await publish(tree, db, { embed: true });
  console.log(report);
}

main().catch((e) => {
  console.error(e instanceof ContentError ? `Content invalid:\n${e.message}` : e);
  process.exit(1);
});
