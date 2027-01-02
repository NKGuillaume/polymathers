import { coreRoute, isCore } from "@/lib/daily-route";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { enroll } from "@/app/(app)/pathways/[slug]/actions";
import { SubjectBadge } from "@/components/SubjectArt";
import { Plate } from "@/components/Plate";
import { Pending, RowLink } from "@/components/ui/Pending";
import { dueConcepts } from "@/lib/assess/session";
import { currentUser } from "@/lib/auth/current-user";
import { unfinished } from "@/lib/assess/unfinished";
import { fading, masteryLevel, type ConceptState } from "@/lib/pks/level";
import { STARTS, starts } from "@/lib/starts";
import { serverClient } from "@/lib/supabase/server";
import { dayIn, dueLabel } from "@/lib/time";
import { readPlace } from "@/lib/last-place";
import { ALL_PAGES_SEEN } from "@/lib/lesson-page";
import { activityName, pathwayCount } from "@/lib/lesson-count";

export const metadata: Metadata = { title: "Today · Polymathers" };

const MIN_PER_REVIEW = 1.5;
const SHOWN = 4;
const HERO = "mt-5 grid w-full max-w-[960px] overflow-hidden rounded-[20px] text-left shell transition-transform duration-(--duration) ease-out hover:-translate-y-0.5 active:translate-y-0 md:grid-cols-[5fr_6fr]";
type Subject = { slug: string; name: string } | null;
type Lesson = { id: string; slug: string; title: string; position: number; status: string };

export default async function TodayPage() {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 8 * 86_400_000).toISOString();

  const [profile, enrolled, catalog, progress, sessions, states, due, answers, practice] = await Promise.all([
    learn.from("profiles").select("username, timezone").eq("user_id", user.id).maybeSingle(),
    learn.from("enrollments").select("started_at, pathways(id, slug, title, subjects(slug, name), lessons(id, slug, title, position, status))").eq("user_id", user.id).order("started_at"),
    learn.from("pathways").select("id, slug, title, subjects(slug, name), lessons!inner(id)").eq("lessons.status", "published").is("owner_id", null).order("title"),
    learn.from("lesson_progress").select("lesson_id, opened_at, last_place, completed_at, section_reached").eq("user_id", user.id).order("opened_at", { ascending: false, nullsFirst: false }),
    learn.from("assessments").select("finished_at, started_at, lesson_id, lessons(slug, title, pathway_id)").eq("user_id", user.id).or(`finished_at.is.null,finished_at.gte.${weekAgo}`).order("started_at", { ascending: false }),
    learn.from("concept_state").select("concept_id, mastery, evidence_count, due, concepts(name, subjects(name, slug))").eq("user_id", user.id),
    dueConcepts(supabase, user.id, now),
    learn.from("practice_answers").select("created_at").eq("user_id", user.id).gte("created_at", weekAgo),
    learn.from("attempts").select("created_at").eq("user_id", user.id).gte("created_at", weekAgo),
  ]);
  for (const r of [profile, enrolled, catalog, progress, sessions, states, answers, practice]) if (r.error) throw new Error(`today lookup failed: ${r.error.message}`);

  const tz = profile.data?.timezone;
  const done = new Set(progress.data!.filter((p) => p.completed_at).map((p) => p.lesson_id as string));
  const partial = progress.data!.filter((p) => !p.completed_at && (p.section_reached || readPlace(p.last_place)));
  const pathways = enrolled.data!.map((e) => {
    const p = e.pathways as unknown as { id: string; slug: string; title: string; subjects: Subject; lessons: Lesson[] };
    const available = p.lessons.filter((l) => l.status === "published").sort((a, b) => a.position - b.position);
    const lessons = coreRoute(available);
    const saved = partial.find((row) => available.some((lesson) => lesson.id === row.lesson_id));
    const resume = available.find((lesson) => lesson.id === saved?.lesson_id);
    return { ...p, lessons, saved, done: lessons.filter((l) => done.has(l.id)).length, next: resume ?? lessons.find((l) => !done.has(l.id)) };
  }).filter((p) => p.lessons.length > 0);
  const recent = sessions.data!.map((s) => ({ ...s, lesson: s.lessons as unknown as { slug: string; title: string; pathway_id: string } | null }));

  const open = unfinished(recent);
  const last = recent.find((s) => s.lesson)?.lesson?.pathway_id;
  const latest = pathways.filter((p) => p.saved).sort((a, b) => partial.indexOf(a.saved!) - partial.indexOf(b.saved!))[0];
  const lead = latest ?? pathways.find((p) => p.id === last && p.next) ?? pathways.find((p) => p.next && p.done) ?? pathways.find((p) => p.next);
  const goNext = lead?.saved ? "Continue lesson" : lead?.done ? "Continue" : "Start";
  const savedStep = readPlace(lead?.saved?.last_place)?.page;
  const resumeNote = !lead?.saved ? "" : savedStep === ALL_PAGES_SEEN ? " · Final steps" : " · In progress";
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
        ? { href: `/lesson/${lead.next.slug}`, verb: goNext, label: lead.next.title, side: `${lead.title}, ${isCore(lead.next) ? `${activityName(lead.slug)} ${lead.lessons.indexOf(lead.next) + 1} of ${lead.lessons.length}` : "Optional practice"}${resumeNote}`, go: goNext }
        : null;
  const heroPathway = open ? pathways.find((p) => p.id === open.lesson?.pathway_id) : due.dueCount ? undefined : lead;

  const studied = new Set(recent.filter((s) => s.finished_at).map((s) => dayIn(tz, new Date(s.finished_at!))));
  for (const answer of [...answers.data!, ...practice.data!]) studied.add(dayIn(tz, new Date(answer.created_at)));
  const week = Array.from({ length: 7 }, (_, i) => dayIn(tz, new Date(now.getTime() - (6 - i) * 86_400_000)));
  const active = week.filter((d) => studied.has(d)).length;

  const subjects = new Map<string, { name: string; states: ConceptState[] }>();
  for (const s of states.data!) {
    const subject = (s.concepts as unknown as { subjects: Subject } | null)?.subjects;
    if (!subject) continue;
    const group = subjects.get(subject.slug) ?? { name: subject.name, states: [] as ConceptState[] };
    group.states.push(s);
    subjects.set(subject.slug, group);
  }
  const completed = pathways.reduce((sum, pathway) => sum + pathway.done, 0);
  const wellKnown = [...subjects.values()].flatMap((group) => group.states).filter((state) => masteryLevel(state) === "Mastered").length;
  const others = catalog.data!.filter((p) => !pathways.some((m) => m.id === p.id));
  const rank = (p: (typeof pathways)[number]) => (!p.next ? 3 : p === lead ? 0 : p.done ? 1 : 2);
  const mine = pathways.filter((p) => p !== heroPathway).toSorted((a, b) => rank(a) - rank(b)).slice(0, SHOWN);
  const [first, ...alternatives] = pathways.length ? [] : starts(others);
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(dayIn(tz, now)));

  const hero = (h: { verb: string; label: string; side: string; go: string }, art: React.ReactNode) => (
    <>
      {art}
      <span className="flex min-w-0 flex-col justify-end gap-2 p-6 md:min-h-[260px] md:p-8">
        <span className="text-lesson-title text-balance md:text-display">
          {h.verb && <span className="sr-only">{h.verb}: </span>}
          {h.label}
        </span>
        <span className="order-first mb-auto font-semibold text-text-2">{h.side}</span>
        <span aria-hidden="true" className="mt-4 inline-flex min-h-12 items-center gap-2 self-start rounded-ui bg-accent px-6 font-bold text-on-accent">
          {h.go}
          <ArrowRightIcon size={20} weight="bold" />
        </span>
      </span>
      <Pending />
    </>
  );
  const ART = "aspect-[2/1] rounded-none! md:aspect-auto";

  return (
    <div className="mx-auto max-w-[1056px]">
      <header className="px-4 pt-6 md:px-8 md:pt-9 lg:px-12">
        <h1 className="text-lesson-title wrap-anywhere md:text-display-sm">{profile.data?.username ? `Hello, ${profile.data.username}` : "Today"}</h1>
        <p className="mt-1 text-text-2">{date}</p>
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
          pathways.length > 0 && <p className="mt-6 text-title">All caught up{due.nextDue ? `. Next review ${dueLabel(tz, new Date(due.nextDue), now)}.` : "."}</p>
        )}
        {pathways.length > 0 && (
          <nav aria-label="Study summary" className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { count: completed, label: completed === 1 ? "Lesson done" : "Lessons done", href: "/pathways" },
              { count: wellKnown, label: wellKnown === 1 ? "Idea mastered" : "Ideas mastered", href: "/concepts" },
              { count: due.dueCount, label: "Due for review", href: "/review" },
            ].map(({ count, label, href }) => (
              <Link key={href} href={href} className="group flex min-w-0 flex-col rounded-ui border border-line bg-surface p-2.5 hover:border-field sm:p-4">
                <span className="flex items-center justify-between gap-1 text-heading tabular-nums">
                  {count}
                  <ArrowRightIcon aria-hidden="true" size={18} className="hidden text-text-2 sm:block" />
                </span>
                <span className="mt-1 text-label wrap-anywhere text-text-2 group-hover:underline sm:text-small">{label}</span>
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="grid max-w-[1056px] gap-7 px-4 py-8 md:px-8 lg:px-12 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          {heroPathway && !mine.length && (
            <section className="rounded-[20px] border border-line bg-surface p-5">
              <h2 className="text-title">{heroPathway.title}</h2>
              <p className="mt-2 text-text-2">{heroPathway.done} of {pathwayCount(heroPathway.lessons.length, heroPathway.slug)} complete</p>
              <div aria-hidden="true" className="my-3 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full bg-text" style={{ width: `${100 * heroPathway.done / heroPathway.lessons.length}%` }} />
              </div>
              {heroPathway.saved && <p className="mt-3 text-small font-semibold">In progress · {heroPathway.next?.title}</p>}
              <Link className="inline-flex min-h-11 items-center text-small font-semibold underline" href={`/concepts?view=${heroPathway.slug}`}>Explore these concepts</Link>
            </section>
          )}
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
                      <span className="min-w-0 flex-1">
                        <span className="block text-title">{p.title}</span>
                        <span className="mt-1 block text-small text-text-2">{p.next ? `${p.saved ? "Continue" : "Next"}: ${p.next.title}` : "Finished. Reviews keep it fresh."}</span>
                        <span className="block text-small text-text-2 tabular-nums">
                          {p.done} of {pathwayCount(p.lessons.length, p.slug)}
                          <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface-2">
                            <span className="block h-full rounded-full bg-text" style={{ width: `${100 * p.done / p.lessons.length}%` }} />
                          </span>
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

        {pathways.length > 0 && (
          <aside aria-label="Your progress" className="grid content-start gap-7 self-start rounded-[20px] border border-line bg-surface p-5">
            <section aria-labelledby="week">
              <h2 id="week" className="text-title">
                {active} of 7 days active
              </h2>
              <p className="mt-1 text-small text-text-2">Days you answered a question or finished a review.</p>
              <ol className="mt-3 grid max-w-[304px] grid-cols-7 gap-1">
                {week.map((d, i) => (
                  <li key={d} className="grid justify-items-center gap-1 text-label text-text-2">
                    <span aria-hidden="true" className={`aspect-square w-full rounded-[6px] border-[1.5px] ${studied.has(d) ? "border-text bg-text" : i === 6 ? "border-dashed border-text" : "border-field"}`} />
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
              <p className="mt-1 text-small text-text-2">{subjects.size === 0 ? "Fills in as you answer questions." : "Choose a subject to explore its concept graph."}</p>
              <ul className="-mx-2 mt-2">
                {[...subjects].map(([slug, { name, states: list }]) => {
                  const fades = list.filter((s) => fading(s, now)).length;
                  const known = list.map(masteryLevel);
                  const well = known.filter((l) => l === "Mastered").length;
                  return (
                    <li key={slug}>
                      <Link href={`/concepts?subject=${encodeURIComponent(slug)}`} className="block rounded-ui px-2 py-2 hover:bg-surface-2">
                        <span className="flex justify-between gap-4">
                          <span className="flex min-w-0 items-center gap-2 font-semibold"><SubjectBadge subject={slug} />{name}</span>
                          {fades > 0 && <span className="text-small text-text-2">{fades} fading</span>}
                        </span>
                        <span className="mt-1 block text-small text-text-2">{well} of {list.length} {list.length === 1 ? "idea" : "ideas"} mastered</span>
                        <span aria-hidden="true" className="mt-2 flex h-2 overflow-hidden rounded-full bg-surface-2">
                          <span className="bg-text" style={{ width: `${100 * well / list.length}%` }} />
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
