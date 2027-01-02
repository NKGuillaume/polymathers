import { coreRoute, isCore } from "@/lib/daily-route";
import { unitRow, unitCheckpoint } from "@/lib/unit-route";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Plate } from "@/components/Plate";
import { LessonList, type Lesson } from "@/components/LessonList";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { Pending } from "@/components/ui/Pending";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { currentUser } from "@/lib/auth/current-user";
import { nextPathway } from "@/lib/next-pathway";
import { pathwayTabTitle } from "@/lib/page-title";
import { partsOf } from "@/lib/parts";
import { weakestLevel, type ConceptState } from "@/lib/pks/level";
import { allRows } from "@/lib/supabase/all";
import { serverClient } from "@/lib/supabase/server";
import { lessonCount } from "@/lib/lesson-count";
import { enroll } from "./actions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: await pathwayTabTitle((await params).slug) };
}

export default async function PathwayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  const { data: pathway, error } = await learn.from("pathways").select("id, title, objectives, subjects(slug, name), sources(title, authors, license, url, attribution)").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`pathway lookup failed: ${error.message}`);
  if (!pathway) notFound();
  const [lessonsRes, enrolRes] = await Promise.all([
    learn.from("lessons").select("id, slug, title, position, sections, lesson_concepts(concepts(slug, name))").eq("pathway_id", pathway.id).eq("status", "published").order("position"),
    learn.from("enrollments").select("pathway_id").eq("pathway_id", pathway.id).eq("user_id", user.id).maybeSingle(),
  ]);
  if (lessonsRes.error) throw new Error(`lesson lookup failed: ${lessonsRes.error.message}`);
  if (enrolRes.error) throw new Error(`enrolment lookup failed: ${enrolRes.error.message}`);
  const allLessons = lessonsRes.data as unknown as Lesson[];
  const lessons = coreRoute(allLessons);
  const extras = allLessons.filter(l => !isCore(l) && !lessons.includes(l));
  if (!lessons.length) notFound();
  type State = ConceptState & { concepts: { slug: string } };
  const [{ data: progress, error: perr }, states] = await Promise.all([
    learn
      .from("lesson_progress")
      .select("lesson_id")
      .eq("user_id", user.id)
      .in("lesson_id", allLessons.map((l) => l.id))
      .not("completed_at", "is", null),
    allRows<State>("mastery lookup", (from, to) =>
      learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id).order("concept_id").range(from, to).overrideTypes<State[], { merge: false }>()),
  ]);
  if (perr) throw new Error(`progress lookup failed: ${perr.message}`);

  const done = new Set(progress.map((p) => p.lesson_id as string));
  const stateOf = new Map(states.map((s) => [s.concepts.slug, s]));
  const levels = new Map(allLessons.map((l) => [l.id, weakestLevel(l.lesson_concepts.flatMap((c) => (c.concepts ? [stateOf.get(c.concepts.slug)] : [])))]));
  const enrolled = !!enrolRes.data;
  const coreDone = lessons.filter(l => done.has(l.id)).length;
  const groups = partsOf(slug, allLessons)?.map(group => ({
    ...group, lessons: group.lessons.filter(l => lessons.includes(l)),
  })).filter(group => group.lessons.length);
  const next = lessons.find((l) => !done.has(l.id));
  const subject = pathway.subjects as unknown as { slug: string; name: string } | null;
  const suggested = enrolled && !next ? await nextPathway(supabase, user.id, slug) : null;
  const units = lessons.filter((lesson) => unitCheckpoint(lesson.slug)).length;
  const lessonTotal = lessons.filter((lesson) => /^\d+$/.test(unitRow(lesson.slug)?.label ?? "")).length;
  const capstones = lessons.filter((lesson) => unitRow(lesson.slug)?.label === "⚑").length;
  const objectives = slug === "data-structures-and-algorithms" ? [
    "Compare how algorithms scale as inputs grow.",
    "Choose between arrays, linked lists, hash tables and trees.",
    "Trace a search, spot an edge case and explain why your solution works.",
  ] : slug === "system-design" ? [
    "Turn a vague request into measurable traffic, storage and latency targets.",
    "Choose where to cache, replicate or queue work and explain the tradeoffs.",
    "Trace a production incident and test whether a retry is safe.",
  ] : pathway.objectives as string[];
  const summary = units ? `${lessons.length} activities` : lessonCount(lessons.length);
  const count = `${coreDone} of ${summary}`;

  return (
    <div className="grid max-w-[1160px] items-start gap-x-12 px-4 py-6 md:px-12 md:py-12 lg:grid-cols-[minmax(0,1fr)_336px]">
      <div className="overflow-hidden rounded-[20px] shell lg:sticky lg:top-12 lg:col-start-2">
        <Plate slug={slug} subject={subject?.slug} done={coreDone} total={lessons.length} className="aspect-[5/2] rounded-none! lg:aspect-[4/3]" />
        <div className="p-5 md:p-6">
          <h1 className="text-lesson-title text-balance wrap-break-word">{pathway.title}</h1>
          <p className="mt-2 text-text-2">
            {subject && <span>{subject.name}, </span>}
            <span className="tabular-nums">{enrolled ? count : summary}{extras.length > 0 && ` on the core route · ${extras.length} optional`}</span>
          </p>
          <div className="mt-5 [&_a]:min-h-12 [&_a]:w-full [&_button]:min-h-12 [&_button]:w-full">
            {!enrolled ? (
              <form action={enroll.bind(null, slug, null)}>
                <SubmitButton>Start lesson 1</SubmitButton>
              </form>
            ) : next ? (
              <>
                <Link href={`/lesson/${next.slug}`} className={`${BUTTON} ${PRIMARY}`}>
                  {coreDone ? "Continue" : "Start"}
                  <Pending />
                </Link>
                <p className="mt-3 text-small text-text-2">
                  {units ? (/^\d+$/.test(unitRow(next.slug)?.label ?? "") ? `Lesson ${unitRow(next.slug)?.label}: ` : "") : `Lesson ${next.position}: `}{next.title}
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold">{extras.length ? "Core route complete. Explore optional cases below." : "Every lesson done. Reviews keep it fresh."}</p>
                {suggested && (
                  <>
                    <Link href={`/pathways/${suggested.slug}`} className={`${BUTTON} ${PRIMARY} mt-4 h-auto text-balance`}>
                      Next: {suggested.title}
                      <Pending />
                    </Link>
                    <p className="mt-3 text-small text-text-2">
                      {suggested.ideasBuiltOn ? `Its lessons build on ${suggested.ideasBuiltOn} ${suggested.ideasBuiltOn === 1 ? "idea" : "ideas"} you learned here.` : `Another pathway in ${subject?.name}.`}
                    </p>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 min-w-0 lg:col-start-1 lg:row-start-1 lg:mt-0">
        {!enrolled && !!objectives?.length && (
          <section aria-labelledby="objectives" className="mb-12">
            <h2 id="objectives" className="text-heading">
              By the end you can
            </h2>
            <ul className="mt-3 grid list-disc gap-2 pl-6 md:max-w-(--measure)">
              {objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-heading">Lessons</h2>
          <Link href={`/concepts?view=${slug}`} className={`${BUTTON} ${GHOST}`}>
            See its concept graph
            <Pending />
          </Link>
        </div>
        {units > 0 && (
          <div className="mt-3 rounded-ui border border-line bg-surface p-4 text-small">
            <p className="font-semibold">{units} units · {lessonTotal} lessons · {units} incidents · {units} checkpoints{capstones > 0 && " · 1 capstone"}</p>
            <p className="mt-1 text-text-2">Follow ★ for the short route. Each unit closes with a real-world problem and a ten-question checkpoint.</p>
          </div>
        )}
        {extras.length > 0 && <p className="mt-3 text-small text-text-2">The core route covers the essentials. Optional cases are below and won’t affect your core progress.</p>}
        <LessonList lessons={lessons} done={done} levels={levels} next={enrolled ? next : undefined} groups={groups} />
        {extras.length > 0 && (
          <details className="mt-6 rounded-ui border border-line p-4">
            <summary className="cursor-pointer font-semibold">Optional practice · {extras.filter(l => done.has(l.id)).length} of {extras.length} completed</summary>
            <LessonList lessons={extras} done={done} levels={levels} />
          </details>
        )}
        {pathway.sources && <SourceFooter source={pathway.sources as unknown as Source} className="mt-12 max-w-(--measure)" />}
      </div>
    </div>
  );
}
