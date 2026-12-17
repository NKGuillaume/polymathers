import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import type { z } from "zod";
import {
  ConceptSchema, LessonFrontMatterSchema, PathwaySchema, SourceSchema, SubjectSchema,
  type Concept, type LessonDoc, type Pathway, type Section, type Source, type Subject,
} from "./schema";

export type ContentTree = {
  subjects: Subject[];
  sources: Source[];
  concepts: (Concept & { subject: string })[];
  pathways: (Pathway & { subject: string })[];
  lessons: LessonDoc[];
};

export class ContentError extends Error {
  constructor(public problems: string[]) {
    super(problems.join("\n"));
    this.name = "ContentError";
  }
}

const HEADING = /^##\s+(.*?)\s*\{#([a-z0-9][a-z0-9-]*)\}\s*$/;
const LOCATOR = /<!--\s*locator:\s*(.+?)\s*-->/;
const NO_ALT_IMG = /!\[\s*\]\(/;

export function loadContent(root: string): ContentTree {
  const bad: string[] = [];
  const rel = (p: string) => path.relative(root, p).split(path.sep).join("/");
  const fail = (file: string, msg: string, line?: number) => bad.push(`${file}${line ? `:${line}` : ""}: ${msg}`);
  const dirs = (d: string) =>
    fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : [];

  function parse<S extends z.ZodType>(schema: S, data: unknown, file: string): z.output<S> | null {
    const r = schema.safeParse(data);
    if (r.success) return r.data;
    for (const i of r.error.issues) fail(file, `${i.path.join(".") || "(root)"}: ${i.message}`);
    return null;
  }
  function yaml(file: string): unknown {
    try {
      return YAML.parse(fs.readFileSync(file, "utf8"));
    } catch (e) {
      fail(rel(file), `invalid YAML: ${(e as Error).message.split("\n")[0]}`);
      return undefined;
    }
  }

  const tree: ContentTree = { subjects: [], sources: [], concepts: [], pathways: [], lessons: [] };

  const srcDir = path.join(root, "sources");
  for (const f of fs.existsSync(srcDir) ? fs.readdirSync(srcDir).sort() : []) {
    if (!f.endsWith(".yaml")) continue;
    const s = parse(SourceSchema, yaml(path.join(srcDir, f)), `sources/${f}`);
    if (s) tree.sources.push(s);
  }

  type RawLesson = { doc: LessonDoc; file: string };
  const raws: RawLesson[] = [];
  for (const sub of dirs(root).filter((d) => d !== "sources")) {
    const sd = path.join(root, sub);
    const subject = parse(SubjectSchema, yaml(path.join(sd, "subject.yaml")), `${sub}/subject.yaml`);
    if (!subject) continue;
    tree.subjects.push(subject);

    const cf = path.join(sd, "concepts.yaml");
    if (fs.existsSync(cf)) {
      const list = yaml(cf);
      if (!Array.isArray(list)) fail(rel(cf), "must be a list of concepts");
      else list.forEach((c, i) => {
        const v = parse(ConceptSchema, c, `${rel(cf)}`);
        if (v) tree.concepts.push({ ...v, subject: subject.slug });
        else bad[bad.length - 1] += ` (item ${i + 1})`;
      });
    }

    for (const pdir of dirs(sd)) {
      const pd = path.join(sd, pdir);
      const pw = parse(PathwaySchema, yaml(path.join(pd, "pathway.yaml")), `${sub}/${pdir}/pathway.yaml`);
      if (!pw) continue;
      tree.pathways.push({ ...pw, subject: subject.slug });
      for (const f of fs.readdirSync(pd).filter((x) => x.endsWith(".md")).sort()) {
        const file = rel(path.join(pd, f));
        const m = /^(\d+)-/.exec(f);
        if (!m) { fail(file, "lesson filename must start with NN-"); continue; }
        const doc = readLesson(path.join(pd, f), file, subject.slug, pw.slug, Number(m[1]));
        if (doc) raws.push({ doc, file });
      }
    }
  }

  function readLesson(abs: string, file: string, subject: string, pathway: string, position: number): LessonDoc | null {
    const raw = fs.readFileSync(abs, "utf8").replace(/\r\n/g, "\n");
    let fm: matter.GrayMatterFile<string>;
    try {
      fm = matter(raw);
    } catch (e) {
      fail(file, `invalid front matter: ${(e as Error).message.split("\n")[0]}`);
      return null;
    }
    const meta = parse(LessonFrontMatterSchema, fm.data, file);
    const bodyStart = raw.slice(0, raw.lastIndexOf(fm.content)).split("\n").length; // 1-based line of body's first line
    const sections: Section[] = [];
    let cur: { key: string; title: string; line: number; lines: string[] } | null = null;
    const seen = new Set<string>();
    const flush = () => {
      if (!cur) return;
      const text = cur.lines.join("\n");
      const loc = LOCATOR.exec(text);
      if (!loc) fail(file, `section "${cur.key}" has no <!-- locator: ... --> comment`, cur.line);
      cur.lines.forEach((l, i) => {
        if (NO_ALT_IMG.test(l)) fail(file, `image has no alt text`, cur!.line + 1 + i);
      });
      sections.push({
        key: cur.key, title: cur.title, locator: loc?.[1] ?? "",
        markdown: text.replace(LOCATOR, "").trim(),
      });
    };
    fm.content.split("\n").forEach((l, i) => {
      const line = bodyStart + i;
      if (/^##\s/.test(l)) {
        flush();
        const h = HEADING.exec(l);
        if (!h) { fail(file, `section heading must look like "## Title {#key}"`, line); cur = null; return; }
        if (seen.has(h[2])) fail(file, `duplicate section key "${h[2]}"`, line);
        seen.add(h[2]);
        cur = { key: h[2], title: h[1], line, lines: [] };
      } else if (cur) cur.lines.push(l);
      else if (l.trim()) fail(file, "text before the first section heading", line);
    });
    flush();
    if (sections.length === 0) fail(file, "lesson has no sections");
    return meta ? { ...meta, subject, pathway, position, file, sections } : null;
  }

  // cross-references
  const slugs = (xs: { slug: string }[]) => new Set(xs.map((x) => x.slug));
  const dup = (kind: string, items: { slug: string; file?: string }[], fallback: (s: string) => string) => {
    const seen = new Set<string>();
    for (const it of items) {
      if (seen.has(it.slug)) fail(it.file ?? fallback(it.slug), `duplicate ${kind} slug "${it.slug}"`);
      seen.add(it.slug);
    }
  };
  dup("source", tree.sources, (s) => `sources/${s}.yaml`);
  dup("subject", tree.subjects, (s) => `${s}/subject.yaml`);
  dup("concept", tree.concepts, (s) => `${s}/concepts.yaml`);
  dup("pathway", tree.pathways, (s) => s);
  dup("lesson", raws.map((r) => ({ slug: r.doc.slug, file: r.file })), (s) => s);

  const conceptSlugs = slugs(tree.concepts);
  for (const c of tree.concepts)
    for (const p of c.prereqs) if (!conceptSlugs.has(p)) fail(`${c.subject}/concepts.yaml`, `concept "${c.slug}" has unknown prereq "${p}"`);
  for (const p of tree.pathways)
    // a present-but-invalid source file is already reported above
    if (!fs.existsSync(path.join(srcDir, `${p.source}.yaml`))) fail(`${p.subject}/${p.slug}/pathway.yaml`, `unknown source "${p.source}"`);

  for (const { doc, file } of raws) {
    for (const c of doc.concepts) if (!conceptSlugs.has(c)) fail(file, `unknown concept "${c}"`);
    const keys = new Set<string>();
    for (const ex of doc.exercises) {
      if (!conceptSlugs.has(ex.concept)) fail(file, `exercise "${ex.key}" has unknown concept "${ex.concept}"`);
      if (keys.has(ex.key)) fail(file, `duplicate exercise key "${ex.key}"`);
      keys.add(ex.key);
    }
    if (!doc.exercises.some((e) => e.kind === "end_check")) fail(file, "lesson needs at least one end_check exercise");
    tree.lessons.push(doc);
  }
  tree.lessons.sort((a, b) => a.subject.localeCompare(b.subject) || a.pathway.localeCompare(b.pathway) || a.position - b.position);

  if (bad.length) throw new ContentError(bad);
  return tree;
}
