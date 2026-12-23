import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { enroll } from "@/app/(app)/pathways/[slug]/actions";
import { Plate } from "@/components/Plate";
import { Pending, RowLink } from "@/components/ui/Pending";
import { dueConcepts } from "@/lib/assess/session";
import { fading, masteryLevel, type ConceptState, type MasteryLevel } from "@/lib/pks/level";
import { STARTS, starts } from "@/lib/starts";
import { serverClient } from "@/lib/supabase/server";
import { dayIn, dueLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Today · Polymathers" };

const MIN_PER_REVIEW = 1.5;
const SHOWN = 4; // pathways listed here; the Pathways page has them all
const HERO = "mt-6 grid w-full max-w-[960px] overflow-hidden rounded-ui border-[1.5px] border-accent-edge bg-accent text-left text-on-accent transition-transform duration-(--duration) ease-out hover:-translate-y-0.5 active:translate-y-0 md:grid-cols-[5fr_6fr]";
const ORDER: MasteryLevel[] = ["Mastered", "Solid", "Learning", "New"];
const FILL: Record<MasteryLevel, string> = { Mastered: "bg-text", Solid: "bg-text", Learning: "bg-linear-to-t from-text from-50% to-transparent to-50%", New: "" };
type Subject = { slug: string; name: string } | null;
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
    learn.from("enrollments").select("started_at, pathways(id, slug, title, subjects(slug, name), lessons(id, slug, title, position, status))").eq("user_id", user.id).order("started_at"),
    // inner join: a pathway with no published lessons has nothing to study
    learn.from("pathways").select("id, slug, title, subjects(slug, name), lessons!inner(id)").eq("lessons.status", "published").is("owner_id", null).order("title"),
    learn.from("lesson_progress").select("lesson_id").eq("user_id", user.id).not("completed_at", "is", null),
    learn.from("assessments").select("finished_at, started_at, lesson_id, lessons(slug, title, pathway_id)").eq("user_id", user.id).or(`finished_at.is.null,finished_at.gte.${weekAgo}`).order("started_at", { ascending: false }),
    learn.from("concept_state").select("concept_id, mastery, evidence_count, due, concepts(name, subjects(name))").eq("user_id", user.id),
    dueConcepts(supabase, user.id, now),
  ]);
  for (const r of [profile, enrolled, catalog, progress, sessions, states]) if (r.error) throw new Error(`today lookup failed: ${r.error.message}`);

  const tz = profile.data?.timezone;
  const done = new Set(progress.data!.map((p) => p.lesson_id as string));
  const pathways = enrolled.data!.map((e) => {
    const p = e.pathways as unknown as { id: string; slug: string; title: string; subjects: Subject; lessons: Lesson[] };
    const lessons = p.lessons.filter((l) => l.status === "published").sort((a, b) => a.position - b.position);
    return { ...p, lessons, done: lessons.filter((l) => done.has(l.id)).length, next: lessons.find((l) => !done.has(l.id)) };
  });
  const recent = sessions.data!.map((s) => ({ ...s, lesson: s.lessons as unknown as { slug: string; title: string; pathway_id: string } | null }));

  // one thing to do, by rule: finish what is open, then reviews, then the next lesson where they last studied
  const open = recent.find((s) => !s.finished_at);
  const last = recent.find((s) => s.lesson)?.lesson?.pathway_id;
  const lead = pathways.find((p) => p.id === last && p.next) ?? pathways.find((p) => p.next && p.done) ?? pathways.find((p) => p.next);
  const ideas = new Map(states.data!.map((c) => [c.concept_id as string, (c.concepts as unknown as { name: string } | null)?.name]));
  const oneSitting = due.concepts.slice(0, due.dueCount);
  const plane = open
    ? { href: open.lesson ? `/lesson/${open.lesson.slug}/recall` : "/review", verb: "Finish", label: open.lesson ? open.lesson.title : "Your review", side: "Your answers so far are saved", go: "Finish" }
    : due.dueCount
      ? {
          href: "/review",
          verb: "",
          label: `Review ${oneSitting.length} ${oneSitting.length === 1 ? "idea" : "ideas"}`,
          side: `About ${Math.max(1, Math.round(due.concepts.length * MIN_PER_REVIEW))} minutes, starting with ${ideas.get(oneSitting[0]) ?? "the oldest"}`,
          go: "Start",
        }
      : lead?.next
        ? { href: `/lesson/${lead.next.slug}`, verb: lead.done ? "Continue" : "Start", label: lead.next.title, side: `${lead.title}, lesson ${lead.next.position} of ${lead.lessons.length}`, go: lead.done ? "Continue" : "Start" }
        : null;
  const heroPathway = open ? pathways.find((p) => p.id === open.lesson?.pathway_id) : due.dueCount ? undefined : lead;

  const studied = new Set(recent.filter((s) => s.finished_at).map((s) => dayIn(tz, new Date(s.finished_at!))));
  const week = Array.from({ length: 7 }, (_, i) => dayIn(tz, new Date(now.getTime() - (6 - i) * 86_400_000)));
  const active = week.filter((d) => studied.has(d)).length;

  const subjects = new Map<string, ConceptState[]>();
  for (const s of states.data!) {
    const name = (s.concepts as unknown as { subjects: { name: string } | null } | null)?.subjects?.name;
    if (name) subjects.set(name, [...(subjects.get(name) ?? []), s as unknown as ConceptState]);
  }
  const others = catalog.data!.filter((p) => !pathways.some((m) => m.id === p.id));
  // the pathway of the last session first, then the ones under way, then the untouched, then the finished
  const rank = (p: (typeof pathways)[number]) => (!p.next ? 3 : p === lead ? 0 : p.done ? 1 : 2);
  const mine = pathways.filter((p) => p !== heroPathway).toSorted((a, b) => rank(a) - rank(b)).slice(0, SHOWN);
  const [first, ...alternatives] = pathways.length ? [] : starts(others); // a new learner gets one place to begin
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(dayIn(tz, now)));

  const hero = (h: { verb: string; label: string; side: string; go: string }, art: React.ReactNode) => (
    <>
      {art}
      <span className="flex min-w-0 flex-col justify-end gap-2 p-6 md:min-h-[300px] md:p-8">
        <span className="text-lesson-title text-balance md:text-display">
          {h.verb && <span className="sr-only">{h.verb}: </span>}
          {h.label}
        </span>
        <span className="order-first mb-auto font-semibold">{h.side}</span>
        <span aria-hidden="true" className="mt-4 inline-flex min-h-12 items-center gap-2 self-start rounded-ui bg-on-accent px-6 font-bold text-accent">
          {h.go}
          <ArrowRightIcon size={20} weight="bold" />
        </span>
      </span>
      <Pending />
    </>
  );
  const ART = "aspect-[2/1] rounded-none md:aspect-auto";

  return (
    <div>
      <header className="construction-grid border-b border-line px-4 py-6 md:px-12 md:py-12">
        <h1 className="w-fit bg-ground text-lesson-title md:text-display-sm">{profile.data?.username ? `Hello, ${profile.data.username}` : "Today"}</h1>
        <p className="mt-1 w-fit bg-ground text-text-2">{date}</p>
        {plane ? (
          <Link href={plane.href} className={HERO}>
            {hero(plane, heroPathway ? <Plate slug={heroPathway.slug} subject={heroPathway.subjects?.slug} done={heroPathway.done} total={heroPathway.lessons.length} className={ART} /> : <Plate slug="review" className={ART} />)}
          </Link>
        ) : first ? (
          <form action={enroll.bind(null, first.slug, null)}>
            <button type="submit" className={HERO}>
              {hero({ verb: "Start", label: first.title, side: STARTS[first.slug] ?? "Lesson 1", go: "Start lesson 1" }, <Plate slug={first.slug} subject={(first.subjects as unknown as Subject)?.slug} className={ART} />)}
            </button>
          </form>
        ) : (
          pathways.length > 0 && <p className="mt-6 w-fit bg-ground text-title">All caught up{due.nextDue ? `. Next review ${dueLabel(tz, new Date(due.nextDue), now)}.` : "."}</p>
        )}
      </header>

      <div className="grid max-w-[1056px] gap-12 px-4 py-8 md:px-12 md:py-12 lg:grid-cols-[minmax(0,1fr)_304px]">
        <div className="min-w-0">
          {mine.length > 0 && (
            <section aria-labelledby="mine">
              <h2 id="mine" className="text-heading">
                {heroPathway ? "Your other pathways" : "Your pathways"}
              </h2>
              <ul className="-mx-2 mt-3 grid gap-1">
                {mine.map((p) => (
                  <li key={p.id}>
                    <RowLink href={p.next ? `/lesson/${p.next.slug}` : `/pathways/${p.slug}`} className="flex items-center gap-4 py-2">
                      <Plate slug={p.slug} subject={p.subjects?.slug} done={p.done} total={p.lessons.length} className="aspect-[4/3] w-24 shrink-0 md:w-28" />
                      <span className="min-w-0">
                        <span className="block text-title">{p.title}</span>
                        <span className="mt-1 block text-small text-text-2">{p.next ? `Next: ${p.next.title}` : "Finished. Reviews keep it fresh."}</span>
                        <span className="block text-small text-text-2 tabular-nums">
                          {p.done} of {p.lessons.length} lessons
                        </span>
                      </span>
                    </RowLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {alternatives.length > 0 && (
            <section aria-labelledby="more">
              <h2 id="more" className="text-heading">
                Or begin with
              </h2>
              <ul className="-mx-2 mt-3 grid gap-1">
                {alternatives.map((p) => {
                  const subject = p.subjects as unknown as Subject;
                  return (
                    <li key={p.id}>
                      <RowLink href={`/pathways/${p.slug}`} className="flex items-center gap-4 py-2">
                        <Plate slug={p.slug} subject={subject?.slug} className="aspect-[4/3] w-24 shrink-0 md:w-28" />
                        <span className="min-w-0">
                          <span className="block text-title">{p.title}</span>
                          <span className="mt-1 block text-small text-text-2">{STARTS[p.slug] ?? subject?.name}</span>
                        </span>
                      </RowLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          <p className="mt-3 flex flex-wrap gap-x-6 text-small font-semibold">
            <Link href="/pathways" className="inline-flex min-h-11 items-center underline">
              All pathways
            </Link>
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
              <p className="mt-1 text-small text-text-2">{subjects.size === 0 ? "Fills in as you answer questions." : "One square is one idea. A full square is one you know well."}</p>
              <ul className="-mx-2 mt-2">
                {[...subjects].map(([name, list]) => {
                  const fades = list.filter((s) => fading(s, now)).length;
                  const known = list.map(masteryLevel).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
                  const well = known.filter((l) => l === "Mastered" || l === "Solid").length;
                  return (
                    <li key={name}>
                      <Link href="/concepts" className="block rounded-ui px-2 py-2 hover:bg-surface-2">
                        <span className="flex justify-between gap-4">
                          <span className="font-semibold">{name}</span>
                          {fades > 0 && <span className="text-small text-text-2">{fades} fading</span>}
                        </span>
                        <span className="sr-only">
                          : {well} of {list.length} ideas known well
                        </span>
                        <span aria-hidden="true" className="mt-2 flex flex-wrap gap-1">
                          {known.map((l, i) => (
                            <span key={i} className={`size-3.5 border-[1.5px] ${l === "New" ? "border-field" : "border-text"} ${FILL[l]}`} />
                          ))}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          </aside>
        )}
      </div>
    </div>
  );
}
