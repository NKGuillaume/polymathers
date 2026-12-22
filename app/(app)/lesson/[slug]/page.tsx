import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ExerciseBox } from "@/components/lesson/ExerciseBox";
import { LessonLayout } from "@/components/lesson/LessonLayout";
import { Prose, Reading } from "@/components/lesson/Reading";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import type { TutorStart } from "@/components/lesson/TutorPanel";
import type { GradeView } from "@/lib/ai/provider";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import type { Level } from "@/lib/content/schema";
import type { SubmitResult } from "@/lib/grading/submit";
import { explanationLevel, type ConceptState } from "@/lib/pks/level";
import { serverEnv } from "@/lib/env";
import { visibleLesson } from "@/lib/lesson";
import { serverClient } from "@/lib/supabase/server";
import { dayIn } from "@/lib/time";

export const metadata: Metadata = { title: "Lesson · Polymathers" };

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  const found = await visibleLesson(supabase, user.id, slug);
  if (!found) notFound();
  const { lesson, pathway } = found;
  const [sourceRes, countRes, progressRes, exRes, profileRes, usageRes, stateRes] = await Promise.all([
    pathway.source_id
      ? learn.from("sources").select("title, authors, license, url, attribution, ai_allowed").eq("id", pathway.source_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    learn.from("lessons").select("id", { count: "exact", head: true }).eq("pathway_id", pathway.id).eq("status", "published"),
    learn.from("lesson_progress").select("section_reached, completed_at").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
    // shortcut: exercises have no position column, so they sort by kind then slug; add one if authored order matters
    learn.from("exercises").select("id, slug, kind, prompt").eq("lesson_id", lesson.id).neq("kind", "end_check").order("slug"),
    learn.from("profiles").select("verified_human, timezone").eq("user_id", user.id).maybeSingle(),
    learn.from("ai_usage").select("day, tutor_calls").eq("user_id", user.id).order("day", { ascending: false }).limit(1).maybeSingle(),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id),
  ]);
  if (sourceRes.error) throw new Error(`source lookup failed: ${sourceRes.error.message}`);
  if (countRes.error) throw new Error(`lesson count failed: ${countRes.error.message}`);
  if (progressRes.error) throw new Error(`progress lookup failed: ${progressRes.error.message}`);
  if (exRes.error) throw new Error(`exercise lookup failed: ${exRes.error.message}`);
  if (profileRes.error) throw new Error(`profile lookup failed: ${profileRes.error.message}`);
  if (usageRes.error) throw new Error(`usage lookup failed: ${usageRes.error.message}`);
  if (stateRes.error) throw new Error(`mastery lookup failed: ${stateRes.error.message}`);
  if (!lesson.sections.length) throw new Error("lesson has no sections");
  const KIND_ORDER = ["check", "exercise"]; // end_checks belong to the recall
  const exercises = exRes.data.toSorted((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));

  // the latest attempt per exercise sets each box's starting state (graded, or pending with Retry) and its answer
  const latest = new Map<string, SubmitResult>();
  const answers = new Map<string, string>();
  if (exercises.length) {
    const { data: tries, error } = await learn
      .from("attempts")
      .select("id, exercise_id, status, score, grade, answer")
      .eq("user_id", user.id)
      .in("exercise_id", exercises.map((e) => e.id))
      .order("created_at", { ascending: false });
    if (error) throw new Error(`attempt lookup failed: ${error.message}`);
    for (const t of tries) {
      if (latest.has(t.exercise_id)) continue;
      answers.set(t.exercise_id, t.answer);
      latest.set(
        t.exercise_id,
        t.status === "graded" && t.grade
          ? { status: "graded", score: Number(t.score), grade: t.grade as GradeView }
          : { status: "pending", reason: sourceRes.data?.ai_allowed === true ? "error" : "not_allowed", attemptId: t.id },
      );
    }
  }
  const source = sourceRes.data as Source | null;
  const finished = !!progressRes.data?.completed_at;
  const levels: Record<string, Level> = Object.fromEntries(
    stateRes.data.map((s) => [(s.concepts as unknown as { slug: string }).slug, explanationLevel(s as unknown as ConceptState)]),
  );

  // the tutor's starting state; the AI day is the learner's own (take_ai_call counts in their time zone)
  const today = dayIn(profileRes.data?.timezone, new Date());
  const left = Math.max(0, serverEnv().AI_TUTOR_DAILY - (usageRes.data?.day === today ? usageRes.data.tutor_calls : 0));
  const tutor: TutorStart = {
    gate: sourceRes.data?.ai_allowed !== true ? "source_not_ai_allowed" : profileRes.data?.verified_human !== true ? "unverified" : left === 0 ? "user_limit" : null,
    left,
  };

  // the book's number for the lesson ("Ch 1 §1.7" gives 1.7), else its position in the pathway
  const number = /§(\d+\.\d+)/.exec(lesson.sections[0].locator)?.[1] ?? String(lesson.position);

  return (
    <LessonLayout
      slug={lesson.slug}
      title={lesson.title}
      number={number}
      meta={`${pathway.title}, lesson ${lesson.position} of ${countRes.count ?? lesson.position}`}
      backHref={`/pathways/${pathway.slug}`}
      backLabel={pathway.title}
      objectives={lesson.objectives ?? []}
      sections={lesson.sections.map(({ key, title, locator }) => ({ key, title, locator }))}
      reachedKey={progressRes.data?.section_reached ?? null}
      tutor={tutor}
    >
      {source && (
        <p className="mb-8 text-small text-text-2">
          From {source.title}
          {source.authors?.length ? `, by ${source.authors.join(", ")}` : ""}
        </p>
      )}
      <Reading sections={lesson.sections} levels={levels} />
      {exercises.length > 0 && (
        <section aria-labelledby="exercises" className="mt-12">
          <h2 id="exercises" className="border-t-2 border-text pt-3 text-heading">
            Practice
          </h2>
          <p className="mt-2 text-small text-text-2">Try these with the lesson in front of you. Look back as much as you like.</p>
          {exercises.map((e) => (
            <ExerciseBox
              key={e.slug}
              slug={e.slug}
              kind={e.kind}
              prompt={<Prose markdown={e.prompt} />}
              pathwayHref={`/pathways/${pathway.slug}`}
              initial={latest.get(e.id) ?? null}
              initialAnswer={answers.get(e.id) ?? ""}
            />
          ))}
        </section>
      )}
      <section aria-labelledby="recall" className="mt-12 border-t-2 border-text pt-3">
        <h2 id="recall" className="text-heading">
          {finished ? "Test yourself again" : "Now, from memory"}
        </h2>
        <p className="mt-2">
          {finished
            ? "You have finished this lesson. Another round uses the questions you have seen least."
            : "Finish the lesson with a short recall. The questions adapt to your answers, and the lesson stays closed while you think."}
        </p>
        <Link href={`/lesson/${lesson.slug}/recall`} className={`${BUTTON} ${PRIMARY} mt-4`}>
          {finished ? "See your last result" : "Start the recall"}
        </Link>
      </section>
      {source && <SourceFooter source={source} />}
    </LessonLayout>
  );
}
