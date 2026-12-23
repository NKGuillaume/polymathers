import type { Level, Section } from "./schema";

const CARD_WORDS = 55;

/** Cuts lesson text into small cards. Code, lists, tables and maths stay whole, on the card of the text that leads into them. */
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
  const words = (b: string) => b.split(/\s+/).length;
  const cards: string[] = [];
  for (const b of blocks) {
    const last = cards.at(-1);
    // the line after a code block usually explains it, so it gets more room
    if (last !== undefined && (!plain(b) || last.endsWith(":") || words(last) + words(b) <= (code(last) ? 90 : CARD_WORDS))) cards[cards.length - 1] = `${last}\n\n${b}`;
    else cards.push(b);
  }
  return cards;
}

export type Step =
  | { kind: "card"; section: string; title: string; locator: string; markdown: string }
  | { kind: "task"; section: string; slug: string };

/** The lesson as a run of screens: each idea in small cards, then its tasks. */
export function lessonSteps(sections: Section[], levels: Record<string, Level>, tasks: { slug: string; concept: string }[]): Step[] {
  // sections without levels or a short version (sources, the book's full text) belong to the reading page
  const stepped = sections.filter((s) => s.levels || s.short);
  const left = [...tasks];
  const steps = (stepped.length ? stepped : sections).flatMap((s): Step[] => {
    const level = levels[s.concept ?? ""] ?? "beginner";
    const text = level === "intermediate" ? s.markdown : (s.levels?.[level] ?? s.markdown);
    const own = left.filter((t) => t.concept === s.concept);
    own.forEach((t) => left.splice(left.indexOf(t), 1));
    return [
      ...splitCards(text).map((markdown): Step => ({ kind: "card", section: s.key, title: s.title, locator: s.locator, markdown })),
      ...own.map((t): Step => ({ kind: "task", section: s.key, slug: t.slug })),
    ];
  });
  const end = steps.at(-1)?.section ?? "";
  return [...steps, ...left.map((t): Step => ({ kind: "task", section: end, slug: t.slug }))];
}
