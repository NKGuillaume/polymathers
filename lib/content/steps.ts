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
  | { kind: "card"; section: string; title: string; locator: string; markdown: string }
  | { kind: "figure"; section: string; title: string; locator: string; figure: Figure; lead?: string }
  | { kind: "task"; section: string; slug: string };

export function lessonSteps(sections: Section[], levels: Record<string, Level>, tasks: { slug: string; concept: string }[]): Step[] {
  const stepped = sections.filter((s) => s.levels || s.short);
  const left = [...tasks];
  const steps = (stepped.length ? stepped : sections).flatMap((s): Step[] => {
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
