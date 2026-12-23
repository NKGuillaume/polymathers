import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { enroll } from "@/app/(app)/pathways/[slug]/actions";
import { Pending, RowLink } from "@/components/ui/Pending";
import { dueConcepts } from "@/lib/assess/session";
import { fading, masteryLevel, type ConceptState, type MasteryLevel } from "@/lib/pks/level";
import { STARTS, starts } from "@/lib/starts";
import { serverClient } from "@/lib/supabase/server";
import { dayIn, dueLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Today · Polymathers" };

const MIN_PER_REVIEW = 1.5;
const SHOWN = 4; // pathways listed here; the Pathways page has them all
const PLANE = "mt-6 flex min-h-24 w-full max-w-[720px] flex-wrap items-end justify-between gap-x-6 gap-y-1 rounded-ui border-[1.5px] border-accent-edge bg-accent px-6 py-4 text-left text-on-accent transition-transform duration-(--duration) ease-out hover:-translate-y-0.5 active:translate-y-0 md:min-h-[120px]";
const LEVELS: MasteryLevel[] = ["Mastered", "Solid", "Learning"];
type Lesson = { id: string; slug: string; title: string; position: number; status: string };

export default async function TodayPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 8 * 86_400_000).toISOString();

  const [profile, enrolled, catalog, progress, sessions, states, due] = await Promise.all([
    learn.from("profiles").select("username, timezone").eq("user_id", user.id).maybeSingle(),
    learn.from("enrollments").select("started_at, pathways(id, slug, title, subjects(name), lessons(id, slug, title, position, status))").eq("user_id", user.id).order("started_at"),
    // inner join: a pathway with no published lessons has nothing to study
    learn.from("pathways").select("id, slug, title, subjects(name), lessons!inner(id)").eq("lessons.status", "published").is("owner_id", null).order("title"),
    learn.from("lesson_progress").select("lesson_id").eq("user_id", user.id).not("completed_at", "is", null),
    learn.from("assessments").select("finished_at, started_at, lesson_id, lessons(slug, title, pathway_id)").eq("user_id", user.id).or(`finished_at.is.null,finished_at.gte.${weekAgo}`).order("started_at", { ascending: false }),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts(subjects(name))").eq("user_id", user.id),
    dueConcepts(supabase, user.id, now),
  ]);
  for (const r of [profile, enrolled, catalog, progress, sessions, states]) if (r.error) throw new Error(`today lookup failed: ${r.error.message}`);

  const tz = profile.data?.timezone;
  const done = new Set(progress.data!.map((p) => p.lesson_id as string));
  const pathways = enrolled.data!.map((e) => {
    const p = e.pathways as unknown as { id: string; slug: string; title: string; subjects: { name: string } | null; lessons: Lesson[] };
    const lessons = p.lessons.filter((l) => l.status === "published").sort((a, b) => a.position - b.position);
    return { ...p, lessons, done: lessons.filter((l) => done.has(l.id)).length, next: lessons.find((l) => !done.has(l.id)) };
  });
  const recent = sessions.data!.map((s) => ({ ...s, lesson: s.lessons as unknown as { slug: string; title: string; pathway_id: string } | null }));

  // one thing to do, by rule: finish what is open, then reviews, then the next lesson where they last studied
  const open = recent.find((s) => !s.finished_at);
  const last = recent.find((s) => s.lesson)?.lesson?.pathway_id;
  const lead = pathways.find((p) => p.id === last && p.next) ?? pathways.find((p) => p.next && p.done) ?? pathways.find((p) => p.next);
  const plane = open
    ? { href: open.lesson ? `/lesson/${open.lesson.slug}/recall` : "/review", label: open.lesson ? `Finish: ${open.lesson.title}` : "Finish your review", side: null }
    : due.dueCount
      ? { href: "/review", label: `Review ${due.dueCount}`, side: `(~${Math.max(1, Math.round(due.concepts.length * MIN_PER_REVIEW))} min)` }
      : lead?.next
        ? { href: `/lesson/${lead.next.slug}`, label: `${lead.done ? "Continue" : "Start"}: ${lead.next.title}`, side: `${lead.title}, lesson ${lead.next.position}` }
        : null;

  const studied = new Set(recent.filter((s) => s.finished_at).map((s) => dayIn(tz, new Date(s.finished_at!))));
  const week = Array.from({ length: 7 }, (_, i) => dayIn(tz, new Date(now.getTime() - (6 - i) * 86_400_000)));
  const active = week.filter((d) => studied.has(d)).length;

  const subjects = new Map<string, ConceptState[]>();
  for (const s of states.data!) {
    const name = (s.concepts as unknown as { subjects: { name: string } | null } | null)?.subjects?.name;
    if (name) subjects.set(name, [...(subjects.get(name) ?? []), s as ConceptState]);
  }
  const others = catalog.data!.filter((p) => !pathways.some((m) => m.id === p.id));
  // the pathway of the last session first, then the ones under way, then the untouched, then the finished
  const rank = (p: (typeof pathways)[number]) => (!p.next ? 3 : p === lead ? 0 : p.done ? 1 : 2);
  const mine = pathways.toSorted((a, b) => rank(a) - rank(b)).slice(0, SHOWN);
  const [first, ...alternatives] = pathways.length ? [] : starts(others); // a new learner gets one place to begin
  const more = catalog.data!.length - mine.length - (first ? 1 + alternatives.length : 0);
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(dayIn(tz, now)));

  return (
    <div>
      <header className="construction-grid border-b border-line px-4 py-8 md:px-12 md:py-12">
        <h1 className="w-fit bg-ground text-display-sm md:text-display">{profile.data?.username ? `Hello, ${profile.data.username}` : "Today"}</h1>
        <p className="mt-2 w-fit bg-ground text-text-2">{date}</p>
        {plane ? (
          <Link href={plane.href} className={PLANE}>
            <span className="min-w-0 text-lesson-title md:text-display-sm">{plane.label}</span>
            {plane.side && <span className="font-semibold">{plane.side}</span>}
            <Pending />
          </Link>
        ) : first ? (
          <form action={enroll.bind(null, first.slug, null)}>
            <button type="submit" className={PLANE}>
              <span className="min-w-0 text-lesson-title md:text-display-sm">Start: {first.title}</span>
              <span className="font-semibold">{STARTS[first.slug] ?? "Lesson 1"}</span>
              <Pending />
            </button>
          </form>
        ) : (
          pathways.length > 0 && <p className="mt-6 w-fit bg-ground text-title">All caught up{due.nextDue ? ` · next review ${dueLabel(tz, new Date(due.nextDue), now)}` : ""}</p>
        )}
      </header>

      <div className="grid gap-12 px-4 py-8 md:px-12 md:py-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          {pathways.length > 0 && (
            <section aria-labelledby="mine">
              <h2 id="mine" className="text-title">
                Your pathways
              </h2>
              <ul className="mt-3 border-t border-line">
                {mine.map((p) => (
                  <li key={p.id} className="border-b border-line">
                    <RowLink href={p.next ? `/lesson/${p.next.slug}` : `/pathways/${p.slug}`} className="grid gap-2 py-4">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-semibold">{p.title}</span>
                        <span className="text-small text-text-2 tabular-nums">
                          {p.done} of {p.lessons.length} lessons
                        </span>
                      </span>
                      <span aria-hidden="true" className="flex flex-wrap gap-1">
                        {p.lessons.map((l) => (
                          <span key={l.id} className={`size-3.5 border-[1.5px] ${done.has(l.id) ? "border-text bg-text" : l === p.next ? "border-accent-edge bg-accent" : "border-field"}`} />
                        ))}
                      </span>
                      <span className="text-small text-text-2">{p.next ? `Next: ${p.next.title}` : "Finished. Reviews keep it fresh."}</span>
                    </RowLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {alternatives.length > 0 && (
            <section aria-labelledby="more">
              <h2 id="more" className="text-title">
                Or begin with
              </h2>
              <ul className="mt-3 border-t border-line">
                {alternatives.map((p) => (
                  <li key={p.id} className="border-b border-line">
                    <RowLink href={`/pathways/${p.slug}`} className="grid min-h-11 gap-1 py-3">
                      <span className="font-semibold">{p.title}</span>
                      <span className="text-small text-text-2">{STARTS[p.slug] ?? (p.subjects as unknown as { name: string } | null)?.name}</span>
                    </RowLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="mt-3 flex flex-wrap gap-x-6 px-2 text-small font-semibold">
            {more > 0 && (
              <Link href="/pathways" className="inline-flex min-h-11 items-center underline">
                All pathways
              </Link>
            )}
            {pathways.length > 0 && (
              <Link href="/practice" className="inline-flex min-h-11 items-center underline">
                Endless practice
              </Link>
            )}
          </p>
        </div>

        {/* nothing to show a new learner yet, so nothing is shown */}
        {pathways.length > 0 && (
          <aside aria-label="Your progress" className="grid content-start gap-12">
            <section aria-labelledby="week">
              <h2 id="week" className="text-title">
                {active} of 7 days this week
              </h2>
              <ol className="mt-3 grid max-w-[304px] grid-cols-7 gap-1">
                {week.map((d, i) => (
                  <li key={d} className="grid justify-items-center gap-1 text-label text-text-2">
                    <span aria-hidden="true" className={`aspect-square w-full border-[1.5px] ${studied.has(d) ? "border-text bg-text" : i === 6 ? "border-dashed border-text" : "border-field"}`} />
                    {new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short" }).format(new Date(d))}
                    <span className="sr-only">{studied.has(d) ? ", studied" : i === 6 ? ", today, not yet" : ", no study"}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="mastery">
              <h2 id="mastery" className="text-title">
                What you know
              </h2>
              {subjects.size === 0 ? (
                <p className="mt-2 text-small text-text-2">Fills in as you answer questions.</p>
              ) : (
                <ul className="mt-3 border-t border-line">
                  {[...subjects].map(([name, list]) => {
                    const counts = [...LEVELS.map((l) => [list.filter((s) => masteryLevel(s) === l).length, l.toLowerCase()] as const), [list.filter((s) => fading(s, now)).length, "fading"] as const];
                    return (
                      <li key={name} className="border-b border-line">
                        <Link href="/concepts" className="block rounded-ui px-2 py-3 hover:bg-surface-2">
                          <span className="font-semibold">{name}</span>
                          <span className="block text-small text-text-2 tabular-nums">
                            {counts
                              .filter(([n]) => n > 0)
                              .map(([n, l]) => `${n} ${l}`)
                              .join(" · ")}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </aside>
        )}
      </div>
    </div>
  );
}
