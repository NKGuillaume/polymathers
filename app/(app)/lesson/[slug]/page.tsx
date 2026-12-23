import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { startRecall } from "@/app/(app)/assess-actions";
import { questionView } from "@/components/assess/screens";
import { Figure } from "@/components/lesson/Figure";
import { Player, type Screen } from "@/components/lesson/Player";
import { Prose } from "@/components/lesson/Prose";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, GHOST } from "@/components/ui/styles";
import type { Question } from "@/lib/assess/session";
import { lessonSteps } from "@/lib/content/steps";
import { visibleLesson } from "@/lib/lesson";
import { explanationLevel, type ConceptState } from "@/lib/pks/level";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Lesson · Polymathers" };

type Concept = { slug: string; name: string; definition: string | null };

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

  const [enrolRes, progressRes, taskRes, stateRes, conceptRes] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", pathway.id).maybeSingle(),
    learn.from("lesson_progress").select("section_reached, completed_at").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
    learn.from("exercises").select("slug, format, prompt, options, unit, concepts!inner(slug)").eq("lesson_id", lesson.id).eq("kind", "check").order("slug"),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id),
    learn.from("lesson_concepts").select("concepts!inner(slug, name, definition)").eq("lesson_id", lesson.id),
  ]);
  for (const [what, r] of Object.entries({ enrolment: enrolRes, progress: progressRes, task: taskRes, mastery: stateRes, concept: conceptRes }))
    if (r.error) throw new Error(`${what} lookup failed: ${r.error.message}`);
  if (!enrolRes.data) redirect(`/lesson/${slug}/read`); // tasks are saved, and only enrolled learners can save

  const levels = Object.fromEntries(stateRes.data!.map((s) => [(s.concepts as unknown as Concept).slug, explanationLevel(s as unknown as ConceptState)]));
  const tasks = taskRes.data!.map((t) => ({ ...t, concept: (t.concepts as unknown as Concept).slug }));
  const steps = lessonSteps(lesson.sections, levels, tasks);
  if (!steps.length) throw new Error("lesson has no steps");
  const screens = steps.map((s): Screen =>
    s.kind !== "task"
      ? { kind: "card", section: s.section, title: s.title, locator: s.locator, body: s.kind === "figure" ? <>{s.lead && <Prose markdown={s.lead} className="mb-6" />}<Figure figure={s.figure} /></> : <Prose markdown={s.markdown} /> }
      : { kind: "task", section: s.section, question: questionView(tasks.find((t) => t.slug === s.slug) as unknown as Question, user.id) },
  );
  // an unfinished lesson opens at the idea the learner had reached
  const reached = progressRes.data?.completed_at ? -1 : steps.findIndex((s) => s.section === progressRes.data?.section_reached);
  const place = (c: Concept) => lesson.sections.findIndex((s) => s.concept === c.slug);
  const concepts = conceptRes.data!.map((c) => c.concepts as unknown as Concept).sort((a, b) => place(a) - place(b));

  return (
    <Player
      slug={lesson.slug}
      title={lesson.title}
      backHref={`/pathways/${pathway.slug}`}
      readHref={`/lesson/${lesson.slug}/read`}
      screens={screens}
      start={Math.max(0, reached)}
      recap={
        <div className="flex flex-1 flex-col py-8">
          <h2 className="text-heading">Today you learned</h2>
          <ol className="mt-5 border-t border-line">
            {concepts.map((c, i) => (
              <li key={c.slug} className="flex gap-4 border-b border-line py-4">
                <span aria-hidden="true" className="text-heading text-text-2 tabular-nums">{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-bold">{c.name}</p>
                  {c.definition && <Prose markdown={c.definition} className="mt-1 text-ui [&>:last-child]:mb-0" />}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6">One thing left: a short checkpoint from memory. It adapts to your answers and finishes the lesson.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <form action={startRecall.bind(null, lesson.slug)}>
              <SubmitButton>Start the checkpoint</SubmitButton>
            </form>
            <Link href={`/lesson/${lesson.slug}/read`} className={`${BUTTON} ${GHOST}`}>
              Read the full version
            </Link>
          </div>
        </div>
      }
    />
  );
}
