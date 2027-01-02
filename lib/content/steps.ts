import { createHash } from "node:crypto";
import { pageName } from "@/lib/lesson-page";
import { dailyOpenings, practicePerSitting, prediction } from "./daily";
import type { Figure } from "./figure";
import type { Level, Section } from "./schema";

const CARD_WORDS = 55;
const words = (b: string) => b.split(/\s+/).length;

export const isShortPlainText = (markdown: string, max = CARD_WORDS) => words(markdown) <= max && !/```|\$\$|^\s*([-*|>#]|\d+\.)\s/m.test(markdown);

export function splitCards(markdown: string): string[] {
  const blocks: string[] = [];
  let cur: string[] = [];
  let fence = false;
  let maths = false;
  const flush = () => {
    if (cur.length) blocks.push(cur.join("\n"));
    cur = [];
  };
  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (!fence && !maths && !line.trim()) { flush(); continue; }
    cur.push(line);
    if (/^\s*```/.test(line)) fence = !fence;
    else if (!fence && (line.match(/\$\$/g) ?? []).length % 2) maths = !maths;
  }
  flush();
  const plain = (b: string) => !/^\s*(```|\$\$|[-*|>]|\d+\.)/.test(b);
  const code = (b: string) => b.trimEnd().endsWith("```");
  const cards: string[] = [];
  for (const b of blocks) {
    const last = cards.at(-1);
    if (last !== undefined && (!plain(b) || last.endsWith(":") || words(last) + words(b) <= (code(last) ? 90 : CARD_WORDS))) cards[cards.length - 1] = `${last}\n\n${b}`;
    else cards.push(b);
  }
  return cards;
}

function joinShortEnd(cards: string[]): string[] {
  const [prev, end] = cards.slice(-2);
  return end && words(end) <= 18 && words(prev) + words(end) <= 90 ? [...cards.slice(0, -2), `${prev}\n\n${end}`] : cards;
}

export type Step =
  | { kind: "card"; section: string; title: string; locator: string; markdown: string; pause?: boolean; deeper?: string; reflect?: string }
  | { kind: "figure"; section: string; title: string; locator: string; figure: Figure; lead?: string }
  | { kind: "task"; section: string; slug: string };

const FINGERPRINT_LENGTH = 12;
const fingerprint = (shown: unknown) => createHash("sha256").update(JSON.stringify(shown)).digest("base64url").slice(0, FINGERPRINT_LENGTH);
export const pageOf = (step: Step): string =>
  pageName(step.section, step.kind === "task" ? step.slug : fingerprint(step.kind === "card" ? [step.title, step.markdown] : [step.title, step.lead, step.figure]));

const PLACED = /^<!--\s*(figure|task):\s*([a-z0-9-]+)\s*-->$/m;
const OWN_TITLE = /^###\s+(\S.*)(?:\n|$)/;

export type Placed = { text: string } | { figure: number } | { task: string };
export const isPlaced = (section: Section) => PLACED.test(section.markdown);
export function placedIn(section: Section): Placed[] {
  const [first, ...rest] = section.markdown.split(PLACED);
  const placed: Placed[] = [{ text: first.trim() }];
  for (let i = 0; i < rest.length; i += 3) placed.push(rest[i] === "figure" ? { figure: Number(rest[i + 1]) - 1 } : { task: rest[i + 1] }, { text: rest[i + 2].trim() });
  return placed.filter((one) => !("text" in one) || one.text);
}

const isTaskCalled = (key: string) => ({ slug }: { slug: string }) => slug.endsWith(`--${key}`);

function placedSteps(section: Section, tasks: { slug: string }[]): Step[] {
  const { key, title, locator } = section;
  const steps: Step[] = [];
  let lead: { text: string; title: string } | null = null;
  const tell = () => {
    if (lead) steps.push({ kind: "card", section: key, locator, title: lead.title, markdown: lead.text });
    lead = null;
  };
  for (const one of placedIn(section)) {
    if ("text" in one) {
      lead = { title: OWN_TITLE.exec(one.text)?.[1] ?? title, text: one.text.replace(OWN_TITLE, "").trim() };
      continue;
    }
    if ("figure" in one) {
      const words = lead as { text: string; title: string } | null;
      steps.push({ kind: "figure", section: key, locator, title: words?.title ?? title, lead: words?.text || undefined, figure: section.figures![one.figure] });
      lead = null;
      continue;
    }
    tell();
    const task = tasks.find(isTaskCalled(one.task));
    if (task) steps.push({ kind: "task", section: key, slug: task.slug });
  }
  tell();
  return steps;
}

export const lessonLevels = (sections: Section[], today: Record<string, Level>, kept: Record<string, Level> = {}): Record<string, Level> =>
  Object.fromEntries(sections.flatMap(({ concept }) => (concept ? [[concept, kept[concept] ?? today[concept] ?? "intermediate"]] : [])));

export function lessonSteps(sections: Section[], levels: Record<string, Level>, tasks: { slug: string; concept: string }[]): Step[] {
  const stepped = sections.filter((s) => s.levels || s.short);
  const slug = tasks[0]?.slug.split("--")[0];
  const opening = prediction(slug);
  const first = stepped[0];
  if (opening && first && stepped.every(s => s.levels?.beginner && !isPlaced(s))) {
    const daily: Step[] = [{ kind: "figure", section: first.key, locator: first.locator, title: "Make a prediction", figure: opening }];
    const remaining = new Set(tasks);
    for (const section of stepped) {
      const { key, title, locator, figures } = section;
      const base = { section: key, locator };
      const cards = joinShortEnd(splitCards(section.levels!.beginner!));
      const own = tasks.filter(t => remaining.has(t) && t.concept === section.concept);
      own.forEach(task => remaining.delete(task));
      if (section === stepped.at(-1)) own.push(...remaining);
      if (section !== first) daily.push({ ...base, kind: "card", title: "Pause or continue", markdown: "Next up · " + title, pause: true });
      const level = levels[section.concept ?? ""] ?? "intermediate";
      const detail = level === "advanced" ? section.levels?.advanced : section.markdown;
      cards.forEach((markdown, index) => {
        const deeper = index === cards.length - 1 ? detail : undefined;
        daily.push({ ...base, kind: "card", title, markdown, deeper });
      });
      for (const figure of figures ?? []) daily.push({ ...base, kind: "figure", title, figure });
      const sittings = Math.ceil(own.length / practicePerSitting);
      const batch = Math.ceil(own.length / Math.max(1, sittings));
      own.forEach((task, index) => {
        if (index && index % batch === 0) {
          daily.push({ ...base, kind: "card", title: "Pause or continue", markdown: "Try another case · " + title, pause: true });
        }
        daily.push({ kind: "task", section: key, slug: task.slug });
      });
    }
    const item = dailyOpenings.get(slug)!;
    const last = stepped.at(-1)!;
    daily.push({
      kind: "card", section: last.key, locator: last.locator, title: "What decides the answer?",
      reflect: item.question, markdown: item.answer + ". " + item.reason + "\n\n" + item.boundary,
    });
    return daily;
  }
  const placed = new Set(stepped.filter(isPlaced).flatMap(placedIn).flatMap((one) => ("task" in one ? [one.task] : [])));
  const left = tasks.filter((task) => ![...placed].some((key) => isTaskCalled(key)(task)));
  const steps = (stepped.length ? stepped : sections).flatMap((s): Step[] => {
    if (isPlaced(s)) return placedSteps(s, tasks);
    const level = levels[s.concept ?? ""] ?? "intermediate";
    const text = level === "intermediate" ? s.markdown : (s.levels?.[level] ?? s.markdown);
    const opening = level === "intermediate" && s.levels?.beginner ? joinShortEnd(splitCards(s.levels.beginner)) : [];
    const own = left.filter((t) => t.concept === s.concept);
    own.forEach((t) => left.splice(left.indexOf(t), 1));
    const early = opening.length && own.length > 2 ? own.splice(0, 1) : [];
    const cards = splitCards(text);
    const lead = s.figures?.length && !cards.at(-1)?.includes("```") && words(cards.at(-1) ?? "") <= CARD_WORDS ? cards.pop() : undefined;
    const card = (markdown: string): Step => ({ kind: "card", section: s.key, title: s.title, locator: s.locator, markdown });
    const task = (t: { slug: string }): Step => ({ kind: "task", section: s.key, slug: t.slug });
    return [
      ...opening.map(card),
      ...early.map(task),
      ...joinShortEnd(cards).map(card),
      ...(s.figures ?? []).map((figure, i): Step => ({ kind: "figure", section: s.key, title: s.title, locator: s.locator, figure, lead: i ? undefined : lead })),
      ...own.map(task),
    ];
  });
  const end = steps.at(-1)?.section ?? "";
  return [...steps, ...left.map((t): Step => ({ kind: "task", section: end, slug: t.slug }))];
}
