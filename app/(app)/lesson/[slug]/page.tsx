import { EditorialDesk } from "@/components/lesson/EditorialDesk";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { FrontDesk } from "@/components/lesson/FrontDesk";
import { TripExample } from "@/components/lesson/TripExample";
import { practicePrompt } from "@/lib/practice-prompt";
import { questionView } from "@/components/assess/screens";
import { Figure } from "@/components/lesson/Figure";
import { Opened } from "@/components/lesson/Opened";
import { Player, type Screen } from "@/components/lesson/Player";
import { Prose } from "@/components/lesson/Prose";
import type { Question } from "@/lib/assess/session";
import { owedTasks, sparesFor, type LessonQuestion } from "@/lib/assess/spares";
import { canTestOut } from "@/lib/assess/test-out";
import { currentUser } from "@/lib/auth/current-user";
import { isCheckpoint, taskOfCase } from "@/lib/content/schema";
import { isShortPlainText, lessonSteps, pageOf } from "@/lib/content/steps";
import { around, findIdeas, termCards, termsIn, type Idea } from "@/lib/ideas";
import { levelsOfVisit, readPlace } from "@/lib/last-place";
import { visibleLesson } from "@/lib/lesson";
import { lessonTabTitle } from "@/lib/page-title";
import { explanationLevel, type ConceptState } from "@/lib/pks/level";
import { serverClient } from "@/lib/supabase/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: await lessonTabTitle((await params).slug) };
}

const NEWEST_ANSWERS = 1000;

type Concept = { slug: string; name: string; definition: string | null };
type Linked = Concept & { id: string; needs: { prereq_id: string }[]; leads: { concept_id: string }[] };

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const found = await visibleLesson(supabase, user.id, slug);
  if (!found) notFound();
  const { lesson, pathway } = found;

  const [enrolRes, progressRes, questionRes, stateRes, conceptRes, attemptRes, spareRes, offersTestOut] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", pathway.id).maybeSingle(),
    learn.from("lesson_progress").select("section_reached, last_place, completed_at").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
    learn.from("exercises").select("slug, kind, stage, difficulty, format, prompt, options, unit, concepts!inner(slug)").eq("lesson_id", lesson.id).in("kind", ["check", "end_check"]).order("slug"),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id),
    learn.from("lesson_concepts").select("concepts!inner(id, slug, name, definition, needs:concept_prereqs!concept_id(prereq_id), leads:concept_prereqs!prereq_id(concept_id))").eq("lesson_id", lesson.id),
    learn.from("attempts").select("score, created_at, exercises!inner(slug, concepts(slug))").eq("user_id", user.id).eq("exercises.lesson_id", lesson.id).eq("exercises.kind", "check").is("assessment_id", null).order("created_at", { ascending: false }).order("id").limit(NEWEST_ANSWERS),
    learn.from("practice_answers").select("score, created_at, exercises!inner(slug, concepts(slug))").eq("user_id", user.id).eq("exercises.lesson_id", lesson.id).eq("exercises.kind", "end_check").order("created_at", { ascending: false }).order("id").limit(NEWEST_ANSWERS),
    canTestOut(supabase, user.id, lesson.id),
  ]);
  for (const [what, r] of Object.entries({ enrolment: enrolRes, progress: progressRes, question: questionRes, mastery: stateRes, concept: conceptRes, attempt: attemptRes, "spare answer": spareRes }))
    if (r.error) throw new Error(`${what} lookup failed: ${r.error.message}`);
  if (!enrolRes.data) redirect(`/lesson/${slug}/read`);

  const own = conceptRes.data!.map((c) => {
    const { id, needs, leads } = c.concepts as unknown as Linked;
    return { id, needs: needs.map((n) => n.prereq_id), leads: leads.map((l) => l.concept_id) };
  });
  const ideas = await findIdeas(supabase, termsIn(lesson.sections), [...new Set(own.flatMap((c) => [...c.needs, ...c.leads]))]);
  const terms = termCards(ideas, lesson.slug);
  const near = around(own, ideas, pathway.id);
  const toNear = (i: Idea) => ({ name: i.name, href: `/lesson/${i.lesson!.slug}`, lesson: i.lesson!.title, pathway: i.lesson!.pathway === pathway.id ? undefined : i.lesson!.pathwayTitle });

  const levelsToday = Object.fromEntries(stateRes.data!.map((s) => [(s.concepts as unknown as Concept).slug, explanationLevel(s as unknown as ConceptState)]));
  const questions = questionRes.data!.map((q) => ({ ...q, concept: (q.concepts as unknown as Concept).slug })) as unknown as (LessonQuestion & Question)[];
  const tasks = questions.filter((q) => q.kind === "check" && !taskOfCase(q.slug));
  const answers = [...attemptRes.data!, ...spareRes.data!].map((a) => {
    const { slug, concepts } = a.exercises as unknown as { slug: string; concepts: { slug: string } | null };
    return { slug, concept: concepts?.slug ?? null, score: a.score === null ? null : Number(a.score), at: Date.parse(a.created_at) };
  }).toSorted((a, b) => a.at - b.at);
  const lastSeen = Object.fromEntries(answers.map((a) => [a.slug, a.at]));
  const views = new Map(questions.map((q) => [q.slug, questionView({ ...q, prompt: practicePrompt(q.slug, q.prompt) }, user.id)]));
  const lendable = isCheckpoint(lesson) ? questions.filter((q) => q.kind === "check") : questions;
  const progress = progressRes.data;
  const isFinished = !!progress?.completed_at;
  const lastPlace = isFinished ? null : readPlace(progress?.last_place);
  const levels = levelsOfVisit(lesson.sections, levelsToday, tasks, lastPlace);
  const steps = lessonSteps(lesson.sections, levels, tasks);
  if (!steps.length) throw new Error("lesson has no steps");
  const screens = steps.map((s, i): Screen => {
    if (s.kind === "task") {
      const spares = sparesFor(tasks.find((t) => t.slug === s.slug)!, lendable, lastSeen);
      return { kind: "task", section: s.section, page: pageOf(s), question: views.get(s.slug)!, spares: spares.map((q) => views.get(q.slug)!) };
    }
    const words = s.kind === "figure" ? s.lead : s.markdown;
    const markdown = words ?? (s.kind === "figure" && s.figure.kind === "explore" ? s.figure.caption : undefined);
    const opensIdea = steps.findIndex((x) => x.section === s.section) === i;
    if (s.kind === "card" && s.pause) {
      return {
        kind: "card", section: s.section, page: pageOf(s), title: s.title, opensIdea, setLarge: false,
        body: <><p>{s.markdown}</p><Link className="mt-4 inline-flex min-h-12 items-center font-semibold underline" href={`/pathways/${pathway.slug}`}>Pause here and return to pathway</Link></>,
      };
    }
    if (s.kind === "card" && (s.deeper || s.reflect)) {
      return {
        kind: "card", section: s.section, page: pageOf(s), title: s.title, opensIdea, setLarge: false,
        body: <>
          {s.reflect ? <p>{s.reflect}</p> : <Prose markdown={s.markdown} terms={terms} />}
          <details className="mt-4">
            <summary className="min-h-11 cursor-pointer text-ui font-semibold underline">
              {s.reflect ? "Compare your reasoning" : "Go deeper"}
            </summary>
            <Prose markdown={s.deeper ?? s.markdown} terms={terms} />
          </details>
        </>,
      };
    }
    const frontDesk = lesson.slug === "aie-capstone" && s.section === "lab" && opensIdea;
    const example = lesson.slug === "dsa-01-pin-down-the-problem" && s.section === "principle" && opensIdea;
    return { kind: "card", section: s.section, page: pageOf(s), title: s.title, opensIdea, setLarge: !!markdown && isShortPlainText(markdown, opensIdea ? 34 : undefined), body: markdown && <Prose markdown={markdown} terms={terms} />, figure: s.kind === "figure" ? <Figure figure={s.figure} captionBeside={!words} /> : lesson.slug === "ct-capstone" && s.section === "newsroom" && opensIdea ? <EditorialDesk /> : frontDesk ? <FrontDesk /> : example ? <TripExample /> : null };
  });
  const place = (c: Concept) => lesson.sections.findIndex((s) => s.concept === c.slug);
  const concepts = conceptRes.data!.map((c) => c.concepts as unknown as Concept).sort((a, b) => place(a) - place(b));

  return (
    <>
      <Opened slug={lesson.slug} />
      <Player
        slug={lesson.slug}
        title={lesson.title}
        backHref={`/pathways/${pathway.slug}`}
        readHref={`/lesson/${lesson.slug}/read`}
        testOutHref={offersTestOut ? `/lesson/${lesson.slug}/recall?test-out` : undefined}
        screens={screens}
        saved={isFinished ? undefined : { section: progress?.section_reached ?? null, page: lastPlace?.page ?? null }}
        levels={levels}
        owed={isFinished ? [] : owedTasks(tasks, answers)}
        askedEarlier={isFinished ? [] : answers.map((a) => a.slug)}
        map={{ needs: near.needs.map(toNear), leads: near.leads.map(toNear) }}
        ideas={concepts.map((c) => ({ section: lesson.sections[place(c)]?.key ?? "", name: c.name, definition: c.definition && <Prose markdown={c.definition} className="mt-1 text-ui text-text-2 [&>:last-child]:mb-0" /> }))}
      />
    </>
  );
}
