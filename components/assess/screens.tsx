import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { Inline, Prose } from "@/components/lesson/Prose";
import type { Status } from "@/lib/assess/engine";
import type { Assessment, Question, Turn } from "@/lib/assess/session";
import { isShortPlainText } from "@/lib/content/steps";
import type { SteppedData } from "@/lib/content/step-parts";
import { isTask, type TaskData } from "@/lib/content/task";
import type { QuestionView } from "./QuestionForm";
import { Runner, type RunnerQuestion } from "./Runner";
import type { SteppedView } from "./Stepped";

function order(seed: string): number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

const full = (text: string) => text.replace(/^\$([^$]+)\$$/, "$\\displaystyle $1$$");

const Label = ({ text }: { text: string }) => <Inline markdown={text} />;

function steppedView(data: SteppedData): SteppedView {
  const { solved, parts, ...shown } = data;
  return {
    ...shown,
    solved: solved.map((line) => <Label key={line} text={line} />),
    parts: parts.map((part) => ({ ...part, ask: <Label text={part.ask} />, bank: "bank" in part ? part.bank.map((token) => ({ ...token, label: part.kind === "fix" ? token.text : <Label text={token.text} /> })) : [] })),
  };
}

export function questionView(q: Pick<Question, "slug" | "format" | "prompt" | "options" | "unit">, seed: string): QuestionView {
  const base = { slug: q.slug, unit: q.unit, prompt: <Prose markdown={q.prompt} className={isShortPlainText(q.prompt, 26) ? "text-lesson-title-sm font-bold md:text-lesson-title" : ""} />, options: [], task: null, stepped: null };
  if (isTask(q.format)) {
    const d = q.options as TaskData;
    const label = (text: string, i?: number) => (d.code ? text : <Label key={i} text={text} />);
    return {
      ...base,
      format: "task",
      task: {
        format: q.format,
        argument: q.format === "fix" && q.slug.includes("--ct-argument"),
        code: d.code,
        typed: d.typed,
        isLoose: d.isLoose,
        digits: d.digits,
        use: d.use,
        parts: d.text?.split("{{}}").map((text, i) => {
          const glued = (i && !d.code && /^[.,;:!?)]+(?=\s|$)/.exec(text)?.[0]) || "";
          return { glued, lines: text.slice(glued.length).split("\n").map(label) };
        }),
        lines: d.lines?.map(label),
        bins: d.bins?.map((b) => <Label key={b} text={b} />),
        bank: d.bank.map((t) => ({ key: t.key, label: label(t.text) })),
      },
    };
  }
  if (q.format === "steps") return { ...base, format: "steps", stepped: steppedView(q.options as unknown as SteppedData) };
  const options = ((q.options as { key: string; text: string }[] | null) ?? [])
    .toSorted((x, y) => order(seed + q.slug + x.key) - order(seed + q.slug + y.key))
    .map((o) => ({ key: o.key, label: <Prose markdown={full(o.text)} images={false} /> }));
  return { ...base, format: q.format, options };
}

export const runnerQuestion = (a: Pick<Assessment, "id">, turn: Turn): RunnerQuestion | null =>
  turn.next && { ...questionView(turn.next.question, a.id), reason: turn.next.reason, answered: turn.answered, expected: turn.expected };

export function QuestionScreen({ a, turn, title, exitHref, doneHref }: { a: Assessment; turn: Turn; title: string; exitHref: string; doneHref: string }) {
  return (
    <Runner
      assessmentId={a.id}
      title={title}
      exitHref={exitHref}
      doneHref={doneHref}
      question={runnerQuestion(a, turn)!}
    />
  );
}

export type ConceptRow = { id: string; name: string; definition: string | null; status: Status; href: string | null };

const SAYS: Record<Status, string> = { secure: "Shown", gap: "Needs practice", unknown: "Not graded yet" };
const TEST_OUT_SAYS: Record<Status, string> = { secure: "Shown", gap: "Missed", unknown: "Not checked yet" };

export function ResultRows({ rows, testOut }: { rows: ConceptRow[]; testOut?: boolean }) {
  return (
    <ul className="mt-8 border-t border-line">
      {rows.map((r, i) => (
        <li key={r.id} className="border-b border-line py-4">
          <p className="flex items-start justify-between gap-4">
            <span className="flex min-w-0 items-start gap-3">
              <span aria-hidden="true" className={`grid size-7 shrink-0 animate-cell place-items-center rounded-full border-[1.5px] ${r.status === "secure" ? "border-good bg-good text-ground" : "border-field"}`} style={{ animationDelay: `${i * 90}ms` }}>
                {r.status === "secure" && <CheckIcon size={20} weight="bold" />}
              </span>
              <span className="min-w-0 text-title wrap-anywhere">{r.name}</span>
            </span>
            <span className="shrink-0 pt-0.5 text-small text-text-2">{(testOut ? TEST_OUT_SAYS : SAYS)[r.status]}</span>
          </p>
          {r.status === "gap" && !testOut && (
            <>
              {r.definition && <Prose markdown={r.definition} className="mt-2 text-ui [&>:last-child]:mb-0" />}
              {r.href && (
                <Link href={r.href} className="mt-1 inline-flex min-h-11 items-center text-small font-semibold underline">
                  Read it again<span className="sr-only">: {r.name}</span>
                </Link>
              )}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
