import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prereqMap } from "@/lib/assess/session";
import { layout, NODE } from "@/lib/concept-map";
import { fading, masteryLevel, type ConceptState, type MasteryLevel } from "@/lib/pks/level";
import { serverClient } from "@/lib/supabase/server";
import { dueLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Concept map · Polymathers" };

const FILLED: Record<MasteryLevel, number> = { New: 0, Learning: 1, Solid: 2, Mastered: 3 };

/** Three square cells: the level as a mark, always beside its name. */
const Cells = ({ level }: { level: MasteryLevel }) => (
  <span aria-hidden="true" className="flex shrink-0 gap-0.5">
    {[1, 2, 3].map((n) => (
      <span key={n} className={`size-2 border ${n <= FILLED[level] ? "border-text bg-text" : "border-field"}`} />
    ))}
  </span>
);

export default async function ConceptsPage({ searchParams }: { searchParams: Promise<{ subject?: string | string[] }> }) {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();
  const [concepts, taught, states, profile, prereqs] = await Promise.all([
    learn.from("concepts").select("id, name, subjects(slug, name)"),
    learn.from("lesson_concepts").select("concept_id, lessons!inner(slug, position)"),
    learn.from("concept_state").select("concept_id, mastery, evidence_count, due").eq("user_id", user.id),
    learn.from("profiles").select("timezone").eq("user_id", user.id).maybeSingle(),
    prereqMap(supabase),
  ]);
  for (const r of [concepts, taught, states]) if (r.error) throw new Error(`concept lookup failed: ${r.error.message}`);

  const state = new Map(states.data!.map((s) => [s.concept_id as string, s as ConceptState]));
  const lesson = new Map<string, { slug: string; position: number }>(); // where each concept is first taught
  for (const t of taught.data!) {
    const l = t.lessons as unknown as { slug: string; position: number };
    const had = lesson.get(t.concept_id);
    if (!had || l.position < had.position) lesson.set(t.concept_id, l);
  }
  // teaching order, so the rows and the map read the way the lessons do
  const all = concepts.data!.filter((c) => lesson.has(c.id)).sort((a, b) => lesson.get(a.id)!.position - lesson.get(b.id)!.position || a.name.localeCompare(b.name));
  const name = new Map(all.map((c) => [c.id as string, c.name as string]));
  const subjects = new Map<string, { slug: string; name: string; list: typeof all }>();
  for (const c of all) {
    const s = c.subjects as unknown as { slug: string; name: string };
    const had = subjects.get(s.slug);
    if (had) had.list.push(c);
    else subjects.set(s.slug, { ...s, list: [c] });
  }
  // one subject at a time: the one asked for, else the one the learner has shown most in
  const shown = (s: { list: typeof all }) => s.list.filter((c) => state.has(c.id)).length;
  const tabs = [...subjects.values()].sort((a, b) => a.name.localeCompare(b.name));
  const asked = (await searchParams).subject;
  const open = tabs.find((s) => s.slug === asked) ?? tabs.toSorted((a, b) => shown(b) - shown(a))[0];
  const list = open?.list ?? [];
  const { nodes, width, height } = layout(list.map((c) => c.id), prereqs);
  const at = new Map(nodes.map((n) => [n.id, n]));
  // within a lesson, an idea comes after the ones it builds on
  const ordered = list.toSorted((a, b) => lesson.get(a.id)!.position - lesson.get(b.id)!.position || at.get(a.id)!.y - at.get(b.id)!.y);

  return (
    <div className="px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">Concept map</h1>
      <p className="mt-3 max-w-(--measure) text-text-2">Each idea sits below the ones it builds on. Your level comes only from answers you have given, and it changes as you show more.</p>
      <nav aria-label="Subjects" className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
        {tabs.map((s) => (
          <Link
            key={s.slug}
            href={`/concepts?subject=${s.slug}`}
            aria-current={s === open ? "page" : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-ui border-[1.5px] border-field px-4 text-small font-semibold hover:bg-surface-2 aria-[current]:border-text aria-[current]:bg-text aria-[current]:text-ground"
          >
            {s.name}
          </Link>
        ))}
      </nav>
      {open && (
        <section aria-labelledby="subject" className="mt-8">
          <h2 id="subject" className="border-t-2 border-text pt-3 text-heading">
            {open.name}
          </h2>
          {/* the list below says everything the picture does */}
          <div aria-hidden="true" className="mt-6 hidden overflow-x-auto pb-4 lg:block">
            <div className="relative" style={{ width, height }}>
              <svg width={width} height={height} className="absolute inset-0">
                {nodes.flatMap((n) =>
                  (prereqs[n.id] ?? []).flatMap((p) => {
                    const from = at.get(p);
                    if (!from) return [];
                    const [x1, y1, x2, y2] = [from.x + NODE.w / 2, from.y + NODE.h, n.x + NODE.w / 2, n.y];
                    const mid = (y2 - y1) / 2;
                    return [<path key={`${p}-${n.id}`} d={`M${x1} ${y1}C${x1} ${y1 + mid} ${x2} ${y2 - mid} ${x2} ${y2}`} fill="none" stroke="var(--field)" strokeWidth="1.5" />];
                  }),
                )}
              </svg>
              {nodes.map((n) => {
                const level = masteryLevel(state.get(n.id));
                return (
                  <Link
                    key={n.id}
                    href={`/lesson/${lesson.get(n.id)!.slug}`}
                    tabIndex={-1}
                    style={{ left: n.x, top: n.y, width: NODE.w, height: NODE.h }}
                    className={`absolute flex flex-col justify-center gap-1 rounded-ui border-[1.5px] bg-surface px-3 hover:bg-surface-2 ${level === "New" ? "border-field" : "border-text"}`}
                  >
                    <span className="line-clamp-2 text-label leading-tight font-semibold">{name.get(n.id)}</span>
                    <span className="flex items-center gap-2 text-label leading-none font-normal text-text-2">
                      <Cells level={level} />
                      {level}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <ul className="mt-6 max-w-[720px] border-t border-line">
            {ordered.map((c) => {
              const s = state.get(c.id);
              const level = masteryLevel(s);
              const before = (prereqs[c.id] ?? []).flatMap((p) => name.get(p) ?? []);
              return (
                <li key={c.id} className="border-b border-line">
                  <Link href={`/lesson/${lesson.get(c.id)!.slug}`} className="flex min-h-11 items-start justify-between gap-4 rounded-ui px-2 py-3 hover:bg-surface-2">
                    <span className="min-w-0">
                      <span className="font-semibold">{c.name}</span>
                      {before.length > 0 && <span className="block text-small text-text-2">Builds on {before.join(", ")}</span>}
                    </span>
                    <span className="grid shrink-0 justify-items-end text-small">
                      <span className="flex items-center gap-2">
                        <Cells level={level} />
                        {level}
                      </span>
                      {s?.due && <span className="text-text-2">{fading(s, now) ? "Fading" : `Review ${dueLabel(profile.data?.timezone, new Date(s.due), now)}`}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
