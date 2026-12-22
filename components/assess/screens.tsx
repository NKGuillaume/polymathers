import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Prose } from "@/components/lesson/Reading";
import type { Status } from "@/lib/assess/engine";
import type { Assessment, Turn } from "@/lib/assess/session";
import { Runner } from "./Runner";

// the same order for one learner's session, a different one the next time
function order(seed: string): number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// an option that is one formula is set full size, so its fractions stay readable
const full = (text: string) => text.replace(/^\$([^$]+)\$$/, "$\\displaystyle $1$$");

export function QuestionScreen({ a, turn, title, exitHref, doneHref }: { a: Assessment; turn: Turn; title: string; exitHref: string; doneHref: string }) {
  const { question: q, reason } = turn.next!;
  return (
    <Runner
      assessmentId={a.id}
      title={title}
      exitHref={exitHref}
      doneHref={doneHref}
      question={{
        slug: q.slug,
        format: q.format,
        reason,
        unit: q.unit,
        answered: turn.answered,
        prompt: <Prose markdown={q.prompt} />,
        options: (q.options ?? [])
          .toSorted((x, y) => order(a.id + q.slug + x.key) - order(a.id + q.slug + y.key))
          .map((o) => ({ key: o.key, label: <Prose markdown={full(o.text)} images={false} /> })),
      }}
    />
  );
}

export type ConceptRow = { id: string; name: string; definition: string | null; status: Status; href: string | null };

const SAYS: Record<Status, string> = { secure: "Shown", gap: "Needs practice", unknown: "Not graded yet" };

/** What a session showed, one row per idea. Gaps carry the definition and a way back to the lesson. */
export function ResultRows({ rows }: { rows: ConceptRow[] }) {
  return (
    <ul className="mt-8 border-t border-line">
      {rows.map((r) => (
        <li key={r.id} className="border-b border-line py-4">
          <p className="flex items-start justify-between gap-4">
            <span className="font-semibold">{r.name}</span>
            <span className="flex shrink-0 items-center gap-1 text-small">
              {r.status === "secure" && <CheckIcon size={16} aria-hidden="true" />}
              {r.status === "gap" && <WarningIcon size={16} aria-hidden="true" />}
              {SAYS[r.status]}
            </span>
          </p>
          {r.status === "gap" && (
            <>
              {r.definition && <Prose markdown={r.definition} className="mt-2 text-ui text-text-2 [&>:last-child]:mb-0" />}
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
