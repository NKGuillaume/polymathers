import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import type { z } from "zod";
import { guessProblems } from "./ask";
import { checkpointProblems } from "./checkpoint";
import { FIGURES_UNPLACED, FiguresSchema, type Figure } from "./figure";
import { isPlaced, placedIn } from "./steps";
import {
  ConceptSchema, LessonFrontMatterSchema, PathwaySchema, SourceSchema, SubjectSchema, UnitSchema,
  LEVELS, exerciseSlug, isRetired, type Concept, type LessonDoc, type Level, type Pathway, type Section, type Source, type Subject, type Unit,
} from "./schema";

export type ContentTree = {
  subjects: (Subject & { file: string })[];
  sources: (Source & { file: string })[];
  concepts: (Concept & { subject: string; file: string })[];
  pathways: (Pathway & { subject: string; file: string })[];
  lessons: LessonDoc[];
};

const refuse = (): never => {
  throw new Error("executable front matter is not allowed");
};

export class ContentError extends Error {
  constructor(public problems: string[]) {
    super(problems.join("\n"));
    this.name = "ContentError";
  }
}

const UNSAVABLE = "has a character that can't be saved (an empty character or half of an emoji)";
const canBeSaved = (value: unknown): boolean =>
  typeof value === "string" ? value.isWellFormed() && !value.includes("\0") : value && typeof value === "object" ? Object.entries(value).flat().every(canBeSaved) : true;

function loopIn(needs: Map<string, string[]>): string[] | null {
  const checked = new Set<string>();
  const follow = (idea: string, path: string[]): string[] | null => {
    if (path.includes(idea)) return [...path.slice(path.indexOf(idea)), idea];
    if (checked.has(idea)) return null;
    checked.add(idea);
    for (const needed of needs.get(idea) ?? []) {
      const loop = follow(needed, [...path, idea]);
      if (loop) return loop;
    }
    return null;
  };
  for (const idea of needs.keys()) {
    const loop = follow(idea, []);
    if (loop) return loop;
  }
  return null;
}

const HEADING = /^##\s+(\S.*?)\s*\{#([a-z0-9][a-z0-9-]*)\}\s*$/;
const LOCATOR = /<!--\s*locator:\s*(.+?)\s*-->/;
const CONCEPT = /<!--\s*concept:\s*([a-z0-9-]+)\s*-->/;
const SHORT = /<!--\s*short\s*-->/;
const LEVEL = /^<!--\s*level:\s*(\S+)\s*-->\s*$/m;
const COMMENTS = /<!--[\s\S]*?-->/g;
const MARKER = /<!--\s*(figure|task)\b/gi;
const NO_ALT_IMG = /!\[\s*\]\(/;
export const TERM = /\]\(concept:([^)\s]*)\)/g;
const PATHWAY_LINK = /\]\(\/pathways\/([^)\s]*)\)/g;

function placeProblems(doc: LessonDoc): string[] {
  const problems: string[] = [];
  const own = new Set(doc.exercises.filter((e) => e.kind === "check" && !e.case_of).map((e) => e.key));
  for (const { key, kind, concept, case_of } of doc.exercises) if (case_of && (kind !== "check" || !doc.exercises.some((e) => e.key === case_of && own.has(e.key) && e.concept === concept))) problems.push(`"${key}" is a case of "${case_of}", which must be a check of this lesson on the same idea`);
  const placed: string[] = [];
  const shown: Figure[] = [];
  for (const section of doc.sections) {
    if ([...section.markdown.matchAll(MARKER)].length !== placedIn(section).filter((one) => !("text" in one)).length) problems.push(`section "${section.key}" has a marker that is not read. Write it on a line of its own, like <!-- figure: 1 --> or <!-- task: key -->`);
    if (!isPlaced(section)) {
      shown.push(...(section.figures ?? []));
      if ((section.figures?.length ?? 0) > FIGURES_UNPLACED) problems.push(`section "${section.key}" has more than ${FIGURES_UNPLACED} figures, so say where each one goes with <!-- figure: 1 -->`);
      continue;
    }
    if (!section.short) problems.push(`section "${section.key}" places figures or tasks, so it must be <!-- short -->`);
    for (const one of placedIn(section)) {
      if ("figure" in one && !section.figures?.[one.figure]) problems.push(`section "${section.key}" places figure ${one.figure + 1}, which is not there`);
      else if ("figure" in one) shown.push(section.figures![one.figure]);
      if ("task" in one && !own.has(one.task)) problems.push(`section "${section.key}" places "${one.task}", which is not a check of this lesson`);
      if ("task" in one) placed.push(one.task);
    }
  }
  for (const key of new Set(placed.filter((one, i) => placed.indexOf(one) !== i))) problems.push(`"${key}" is placed twice`);
  problems.push(...guessProblems(shown.filter((figure) => figure.kind === "ask")));
  const used = new Set(shown);
  for (const figure of new Set(doc.sections.filter(isPlaced).flatMap((section) => section.figures ?? []))) if (!used.has(figure)) problems.push(`a figure is never shown: "${figure.caption}"`);
  return problems;
}

export function loadContent(root: string): ContentTree {
  const bad: string[] = [];
  const rel = (p: string) => path.relative(root, p).split(path.sep).join("/");
  const fail = (file: string, msg: string, line?: number) => bad.push(`${file}${line ? `:${line}` : ""}: ${msg}`);
  const dirs = (d: string) =>
    fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : [];

  function parse<S extends z.ZodType>(schema: S, data: unknown, file: string): z.output<S> | null {
    const r = schema.safeParse(data);
    if (r.success && !canBeSaved(r.data)) fail(file, UNSAVABLE);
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

  const invalidSources = new Set<string>();
  const srcDir = path.join(root, "sources");
  for (const f of fs.existsSync(srcDir) ? fs.readdirSync(srcDir).sort() : []) {
    if (!f.endsWith(".yaml")) continue;
    const s = parse(SourceSchema, yaml(path.join(srcDir, f)), `sources/${f}`);
    if (s) tree.sources.push({ ...s, file: `sources/${f}` });
    else invalidSources.add(f.replace(/\.yaml$/, ""));
  }

  const figures = new Map<string, { figures: Figure[]; file: string; used: boolean }>();
  const figDir = path.join(root, "figures");
  for (const f of fs.existsSync(figDir) ? fs.readdirSync(figDir).sort() : []) {
    if (!f.endsWith(".yaml")) continue;
    for (const [concept, raw] of Object.entries((yaml(path.join(figDir, f)) ?? {}) as Record<string, unknown>)) {
      const file = `figures/${f} (${concept})`;
      const list = parse(FiguresSchema, Array.isArray(raw) ? raw : [raw], file);
      if (list) figures.set(`${path.basename(f, ".yaml")}/${concept}`, { figures: list, file, used: false });
      for (const f of list ?? []) if (f.kind === "image" && !fs.existsSync(path.join(root, "..", "public", f.src))) fail(file, `no such picture: public${f.src}`);
    }
  }

  type RawLesson = { doc: LessonDoc; file: string; folder: string };
  const raws: RawLesson[] = [];
  const units: (Unit & { folder: string; subject: string; file: string })[] = [];
  for (const sub of dirs(root).filter((d) => d !== "sources" && d !== "figures")) {
    const sd = path.join(root, sub);
    if (!fs.existsSync(path.join(sd, "subject.yaml"))) { fail(sub, "not a subject (no subject.yaml)"); continue; }
    const subject = parse(SubjectSchema, yaml(path.join(sd, "subject.yaml")), `${sub}/subject.yaml`);
    if (subject) tree.subjects.push({ ...subject, file: `${sub}/subject.yaml` });
    const subSlug = subject?.slug ?? sub;

    if (fs.existsSync(path.join(sd, "concepts.yaml"))) fail(`${sub}/concepts.yaml`, "ideas belong in the concepts.yaml of the pathway that teaches them first");

    for (const pdir of dirs(sd)) {
      const pd = path.join(sd, pdir);
      const pf = `${sub}/${pdir}/pathway.yaml`;
      const unitFile = `${sub}/${pdir}/unit.yaml`;
      const isUnit = fs.existsSync(path.join(pd, "unit.yaml"));
      if (!isUnit && !fs.existsSync(path.join(pd, "pathway.yaml"))) { fail(`${sub}/${pdir}`, "not a pathway (no pathway.yaml) and not a unit of one (no unit.yaml)"); continue; }
      if (isUnit && fs.existsSync(path.join(pd, "pathway.yaml"))) fail(unitFile, "a folder is a pathway or a unit of one, not both");
      const unit = isUnit ? parse(UnitSchema, yaml(path.join(pd, "unit.yaml")), unitFile) : null;
      if (unit) units.push({ ...unit, folder: `${sub}/${pdir}`, subject: subSlug, file: unitFile });
      const pw = isUnit ? null : parse(PathwaySchema, yaml(path.join(pd, "pathway.yaml")), pf);
      if (pw) tree.pathways.push({ ...pw, subject: subSlug, file: pf });
      for (const inside of dirs(pd)) if (fs.existsSync(path.join(pd, inside, "unit.yaml"))) fail(`${sub}/${pdir}/${inside}`, "a unit's folder stands beside its pathway's folder, not inside it");
      const conceptsFile = `${sub}/${pdir}/concepts.yaml`;
      if (fs.existsSync(path.join(pd, "concepts.yaml"))) {
        const list = yaml(path.join(pd, "concepts.yaml"));
        if (!Array.isArray(list)) fail(conceptsFile, "must be a list of concepts");
        else list.forEach((c, i) => {
          const v = parse(ConceptSchema, c, conceptsFile);
          if (v) tree.concepts.push({ ...v, subject: subSlug, file: conceptsFile });
          else bad[bad.length - 1] += ` (item ${i + 1})`;
        });
      }
      const byPos = new Map<number, string>();
      for (const f of fs.readdirSync(pd).filter((x) => x.endsWith(".md")).sort()) {
        const file = rel(path.join(pd, f));
        const m = /^(\d+)-/.exec(f);
        if (!m) { fail(file, "lesson filename must start with NN-"); continue; }
        const pos = Number(m[1]);
        if (byPos.has(pos)) fail(file, `duplicate lesson number ${m[1]} (also ${byPos.get(pos)})`);
        byPos.set(pos, f);
        const doc = readLesson(path.join(pd, f), file, subSlug, unit?.pathway ?? pw?.slug ?? pdir, pos);
        if (doc) raws.push({ doc, file, folder: `${sub}/${pdir}` });
      }
    }
  }

  function readLesson(abs: string, file: string, subject: string, pathway: string, position: number): LessonDoc | null {
    const raw = fs.readFileSync(abs, "utf8").replace(/\r\n/g, "\n");
    if (!canBeSaved(raw)) fail(file, UNSAVABLE);
    let fm: matter.GrayMatterFile<string>;
    try {
      fm = matter(raw, { engines: { js: refuse, javascript: refuse } });
    } catch (e) {
      fail(file, `invalid front matter: ${(e as Error).message.split("\n")[0]}`);
      return null;
    }
    const meta = parse(LessonFrontMatterSchema, fm.data, file);
    const bodyStart = raw.slice(0, raw.lastIndexOf(fm.content)).split("\n").length;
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
      const concept = CONCEPT.exec(text)?.[1];
      const [common, ...parts] = text.replace(LOCATOR, "").replace(CONCEPT, "").replace(SHORT, "").split(LEVEL);
      const levels: Partial<Record<Level, string>> = {};
      for (let i = 0; i < parts.length; i += 2) {
        const name = parts[i] as Level;
        if (!LEVELS.includes(name)) fail(file, `section "${cur.key}" has unknown level "${name}"`, cur.line);
        else if (levels[name] !== undefined) fail(file, `section "${cur.key}" has two "${name}" versions`, cur.line);
        else levels[name] = parts[i + 1].trim();
      }
      const base = { key: cur.key, title: cur.title, locator: loc?.[1] ?? "" };
      if (!parts.length) sections.push({ ...base, markdown: common.trim(), ...(concept && { concept }), ...(SHORT.test(text) && { short: true as const }) });
      else {
        const gap = LEVELS.filter((l) => !levels[l]);
        if (gap.length) fail(file, `section "${cur.key}" has no ${gap.join(" or ")} version`, cur.line);
        if (!concept) fail(file, `section "${cur.key}" has levels, so it needs a <!-- concept: ... --> comment`, cur.line);
        if (common.trim()) fail(file, `section "${cur.key}" has text before its first level`, cur.line);
        const { intermediate = "", beginner, advanced } = levels;
        sections.push({ ...base, markdown: intermediate, concept, levels: { beginner, advanced } });
      }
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

  const slugs = (xs: { slug: string }[]) => new Set(xs.map((x) => x.slug));
  const dup = (kind: string, items: { slug: string; file: string }[]) => {
    const seen = new Set<string>();
    for (const it of items) {
      if (seen.has(it.slug)) fail(it.file, `duplicate ${kind} slug "${it.slug}"`);
      seen.add(it.slug);
    }
  };
  dup("source", tree.sources);
  dup("subject", tree.subjects);
  dup("concept", tree.concepts);
  dup("pathway", tree.pathways);
  for (const [i, one] of units.entries()) {
    const home = tree.pathways.find((p) => p.slug === one.pathway);
    if (home?.subject !== one.subject) fail(one.file, `"${one.pathway}" is not a pathway of this subject`);
    if (one.unit === 1 && raws.some((raw) => raw.folder === `${one.subject}/${one.pathway}`))
      fail(one.file, "unit: the pathway folder already contains the first unit");
    if (!raws.some((raw) => raw.folder === one.folder)) fail(one.file, "a unit needs at least one lesson");
    if (units.slice(0, i).some((other) => other.pathway === one.pathway && other.unit === one.unit)) fail(one.file, `"${one.pathway}" has two units ${one.unit}`);
  }
  const isInUnit = (raw: RawLesson) => units.some((one) => one.folder === raw.folder);
  const lastLesson = (of: RawLesson[]) => Math.max(0, ...of.map(({ doc }) => doc.position));
  for (const pathway of new Set(units.map((one) => one.pathway))) {
    let last = lastLesson(raws.filter((raw) => raw.doc.pathway === pathway && !isInUnit(raw)));
    for (const { folder } of units.filter((one) => one.pathway === pathway).toSorted((a, b) => a.unit - b.unit))
      for (const { doc } of raws.filter((raw) => raw.folder === folder).toSorted((a, b) => a.doc.position - b.doc.position)) doc.position = ++last;
  }
  dup("lesson", raws.map((r) => ({ slug: r.doc.slug, file: r.file })));

  const sourceSlugs = slugs(tree.sources);
  const conceptSlugs = slugs(tree.concepts);
  const pathwaySlugs = slugs(tree.pathways);
  for (const c of tree.concepts)
    for (const p of c.prereqs) if (!conceptSlugs.has(p)) fail(c.file, `concept "${c.slug}" has unknown prereq "${p}"`);
  const loop = loopIn(new Map(tree.concepts.map((c) => [c.slug, c.prereqs])));
  if (loop) fail(tree.concepts.find((c) => c.slug === loop[0])!.file, `ideas need each other in a loop: ${loop.join(" > ")}`);
  const joined = new Set(tree.concepts.flatMap((c) => c.prereqs.map((p) => [c.slug, p].sort().join(" "))));
  for (const c of tree.concepts)
    for (const r of c.related) {
      const pair = [c.slug, r].sort().join(" ");
      if (!conceptSlugs.has(r)) fail(c.file, `concept "${c.slug}" has unknown related concept "${r}"`);
      else if (r === c.slug) fail(c.file, `concept "${c.slug}" is related to itself`);
      else if (joined.has(pair)) fail(c.file, `concept "${c.slug}" is already linked to "${r}"`);
      joined.add(pair);
    }
  for (const p of tree.pathways)
    if (!sourceSlugs.has(p.source) && !invalidSources.has(p.source)) fail(p.file, `unknown source "${p.source}"`);

  for (const { doc, file, folder } of raws) {
    for (const c of doc.concepts) if (!conceptSlugs.has(c)) fail(file, `unknown concept "${c}"`);
    for (const s of doc.sections) if (s.concept && !conceptSlugs.has(s.concept)) fail(file, `section "${s.key}" has unknown concept "${s.concept}"`);
    for (const s of doc.sections)
      for (const [, c] of [s.markdown, ...Object.values(s.levels ?? {})].join("\n").matchAll(TERM)) if (!conceptSlugs.has(c)) fail(file, `section "${s.key}" links to unknown concept "${c}"`);
    for (const s of doc.sections)
      for (const [, linked] of [s.markdown, ...Object.values(s.levels ?? {})].join("\n").matchAll(PATHWAY_LINK)) if (!pathwaySlugs.has(linked)) fail(file, `section "${s.key}" links to unknown pathway "${linked}"`);
    const keys = new Set<string>();
    for (const ex of doc.exercises) {
      if (!conceptSlugs.has(ex.concept)) fail(file, `exercise "${ex.key}" has unknown concept "${ex.concept}"`);
      if (keys.has(ex.key)) fail(file, `duplicate exercise key "${ex.key}"`);
      keys.add(ex.key);
    }
    for (const ex of doc.exercises) if (isRetired(exerciseSlug(doc.slug, ex), doc)) fail(file, `"${ex.key}" is retired and still in the lesson`);
    if (!doc.exercises.some((e) => e.kind === "end_check")) fail(file, "lesson needs at least one end_check exercise");
    for (const s of doc.sections) {
      const showsFigures = !isPlaced(s) || placedIn(s).some((one) => "figure" in one);
      const f = s.concept && showsFigures && (s.levels || s.short) ? (figures.get(`${path.basename(folder)}/${s.concept}`) ?? [...figures].find(([key]) => key.endsWith(`/${s.concept}`))?.[1]) : undefined;
      if (f) { s.figures = f.figures; f.used = true; }
      else if (!s.levels && !isPlaced(s) && !s.markdown.replace(COMMENTS, "").trim()) fail(file, `section "${s.key}" is empty`);
    }
    for (const problem of [...placeProblems(doc), ...checkpointProblems(doc, raws.map((raw) => raw.doc))]) fail(file, problem);
    if (doc.sections.length && doc.sections.every((s) => s.short)) fail(file, "every section is short, so the full lesson would be empty");
    tree.lessons.push(doc);
  }
  for (const f of figures.values()) if (!f.used) fail(f.file, "no lesson teaches this concept");
  tree.lessons.sort((a, b) => a.subject.localeCompare(b.subject) || a.pathway.localeCompare(b.pathway) || a.position - b.position);

  if (bad.length) throw new ContentError(bad);
  return tree;
}
