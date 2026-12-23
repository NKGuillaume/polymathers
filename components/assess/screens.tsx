import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { Inline, Prose } from "@/components/lesson/Prose";
import type { Status } from "@/lib/assess/engine";
import type { Assessment, Question, Turn } from "@/lib/assess/session";
import { isShortPlainText } from "@/lib/content/steps";
import { isTask, type TaskData } from "@/lib/content/task";
import type { QuestionView } from "./QuestionForm";
import { Runner } from "./Runner";

// the same order for one learner's session, a different one the next time
function order(seed: string): number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// an option that is one formula is set full size, so its fractions stay readable
const full = (text: string) => text.replace(/^\$([^$]+)\$$/, "$\\displaystyle $1$$");

const Label = ({ text, code }: { text: string; code?: boolean }) => (code ? <>{text}</> : <Inline markdown={text} />);

/** A question ready to show: markdown rendered here, on the server. `seed` fixes the order of a choice's options. */
export function questionView(q: Pick<Question, "slug" | "format" | "prompt" | "options" | "unit">, seed: string): QuestionView {
  const base = { slug: q.slug, unit: q.unit, prompt: <Prose markdown={q.prompt} className={isShortPlainText(q.prompt, 26) ? "text-lesson-title-sm font-bold md:text-heading" : ""} />, options: [], task: null };
  if (isTask(q.format)) {
    const d = q.options as TaskData;
    const label = (text: string, i?: number) => <Label key={i} text={text} code={d.code} />;
    return {
      ...base,
      format: "task",
      task: {
        format: q.format,
        code: d.code,
        // the full stop after a gap travels with the gap, or it can start the next line
        parts: d.text?.split("{{}}").map((text, i) => {
          const glued = (i && !d.code && /^[.,;:!?)]+(?=\s|$)/.exec(text)?.[0]) || "";
          return { glued, body: label(text.slice(glued.length), i) };
        }),
        lines: d.lines?.map(label),
        bins: d.bins?.map((b) => <Label key={b} text={b} />),
        bank: d.bank.map((t) => ({ key: t.key, label: label(t.text) })),
      },
    };
  }
  const options = ((q.options as { key: string; text: string }[] | null) ?? [])
    .toSorted((x, y) => order(seed + q.slug + x.key) - order(seed + q.slug + y.key))
    .map((o) => ({ key: o.key, label: <Prose markdown={full(o.text)} images={false} /> }));
  return { ...base, format: q.format, options };
}

export function QuestionScreen({ a, turn, title, exitHref, doneHref }: { a: Assessment; turn: Turn; title: string; exitHref: string; doneHref: string }) {
  const { question: q, reason } = turn.next!;
  return (
    <Runner
      assessmentId={a.id}
      title={title}
      exitHref={exitHref}
      doneHref={doneHref}
      question={{ ...questionView(q, a.id), reason, answered: turn.answered }}
    />
  );
}

export type ConceptRow = { id: string; name: string; definition: string | null; status: Status; href: string | null };

const SAYS: Record<Status, string> = { secure: "Shown", gap: "Needs practice", unknown: "Not graded yet" };

/** What a session showed, one row per idea. Gaps carry the definition and a way back to the lesson. */
export function ResultRows({ rows }: { rows: ConceptRow[] }) {
  return (
    <ul className="mt-8 border-t border-line">
      {rows.map((r, i) => (
        <li key={r.id} className="border-b border-line py-4">
          <p className="flex items-start justify-between gap-4">
            <span className="flex min-w-0 items-start gap-3">
              <span aria-hidden="true" className={`grid size-7 shrink-0 animate-cell place-items-center border-[1.5px] ${r.status === "secure" ? "border-text bg-text text-ground" : "border-field"}`} style={{ animationDelay: `${i * 90}ms` }}>
                {r.status === "secure" && <CheckIcon size={20} weight="bold" />}
              </span>
              <span className="text-title">{r.name}</span>
            </span>
            <span className="shrink-0 pt-0.5 text-small text-text-2">{SAYS[r.status]}</span>
          </p>
          {r.status === "gap" && (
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
