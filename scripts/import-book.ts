import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { SourceSchema } from "../lib/content/schema";
import { slugify, splitBook } from "../lib/content/split";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const USAGE = "usage: tsx scripts/import-book.ts <source-slug> <file-or-url> <subject>/<pathway>";
const name = (s: string) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

function write(file: string, text: string) {
  if (fs.existsSync(file)) return console.log(`skip ${file} (exists)`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, { flag: "wx" });
  console.log(`wrote ${file}`);
}

async function main() {
  const [src, input, target] = process.argv.slice(2);
  const [subject, pathway, extra] = (target ?? "").split("/");
  if (!SLUG.test(src ?? "") || !input || !SLUG.test(subject) || !SLUG.test(pathway ?? "") || extra !== undefined) throw new Error(USAGE);

  const source = SourceSchema.parse(YAML.parse(fs.readFileSync(path.join("content", "sources", `${src}.yaml`), "utf8")));
  const isUrl = /^https?:\/\//.test(input);
  let html: string;
  if (isUrl) {
    const url = new URL(input).href;
    const book = source.url ? new URL(source.url) : null;
    if (!book || new URL(url).origin !== book.origin || !url.startsWith(book.href))
      throw new Error(`${input} is not under the source's url (${source.url ?? "none set"})`);
    const res = await fetch(url, {
      headers: { "user-agent": "polymathers-book-import/0.1 (one-time import of an openly licensed book)" },
      signal: AbortSignal.timeout(30_000),
      redirect: "error",
    });
    if (!res.ok) throw new Error(`fetch ${input}: HTTP ${res.status}`);
    html = await res.text();
  } else html = fs.readFileSync(input, "utf8");

  const parts = splitBook(html, "section", isUrl ? input : (source.url ?? ""));
  if (parts.length === 0) throw new Error(`no book sections found in ${input}`);

  const subDir = path.join("content", subject);
  const dir = path.join(subDir, pathway);
  write(path.join(subDir, "subject.yaml"), YAML.stringify({ slug: subject, name: name(subject) }));
  write(path.join(dir, "pathway.yaml"), YAML.stringify({ slug: pathway, title: name(pathway), objectives: [], source: src }));
  for (const p of parts) {
    const nn = p.locator.split(".").pop()!.padStart(2, "0");
    const taken = fs.existsSync(dir) && fs.readdirSync(dir).find((f) => f.startsWith(`${nn}-`));
    if (taken) { console.log(`skip ${p.locator}: ${path.join(dir, taken)} exists`); continue; }
    const fm = YAML.stringify({ slug: slugify(p.title), title: p.title, objectives: [], concepts: [], exercises: [] });
    write(path.join(dir, `${nn}-${slugify(p.title)}.md`), `---\n${fm}---\n\n${p.markdown}\n`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
