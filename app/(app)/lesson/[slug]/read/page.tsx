import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { enroll } from "@/app/(app)/pathways/[slug]/actions";
import { LessonLayout } from "@/components/lesson/LessonLayout";
import { Reading } from "@/components/lesson/Reading";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import type { TutorStart } from "@/components/lesson/TutorPanel";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import type { Level } from "@/lib/content/schema";
import { explanationLevel, type ConceptState } from "@/lib/pks/level";
import { serverEnv } from "@/lib/env";
import { visibleLesson } from "@/lib/lesson";
import { serverClient } from "@/lib/supabase/server";
import { dayIn } from "@/lib/time";

export const metadata: Metadata = { title: "Full lesson · Polymathers" };

export default async function ReadPage({ params }: { params: Promise<{ slug: string }> }) {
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
  const [sourceRes, countRes, progressRes, profileRes, usageRes, stateRes, enrolRes] = await Promise.all([
    pathway.source_id
      ? learn.from("sources").select("title, authors, license, url, attribution, ai_allowed").eq("id", pathway.source_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    learn.from("lessons").select("id", { count: "exact", head: true }).eq("pathway_id", pathway.id).eq("status", "published"),
    learn.from("lesson_progress").select("section_reached, completed_at").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
    learn.from("profiles").select("verified_human, timezone").eq("user_id", user.id).maybeSingle(),
    learn.from("ai_usage").select("day, tutor_calls").eq("user_id", user.id).order("day", { ascending: false }).limit(1).maybeSingle(),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id),
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", pathway.id).maybeSingle(),
  ]);
  if (enrolRes.error) throw new Error(`enrolment lookup failed: ${enrolRes.error.message}`);
  const enrolled = !!enrolRes.data;
  if (sourceRes.error) throw new Error(`source lookup failed: ${sourceRes.error.message}`);
  if (countRes.error) throw new Error(`lesson count failed: ${countRes.error.message}`);
  if (progressRes.error) throw new Error(`progress lookup failed: ${progressRes.error.message}`);
  if (profileRes.error) throw new Error(`profile lookup failed: ${profileRes.error.message}`);
  if (usageRes.error) throw new Error(`usage lookup failed: ${usageRes.error.message}`);
  if (stateRes.error) throw new Error(`mastery lookup failed: ${stateRes.error.message}`);
  const sections = lesson.sections.filter((x) => !x.short); // short versions belong to the step-by-step lesson
  if (!sections.length) throw new Error("lesson has no sections");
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
  const number = /§(\d+\.\d+)/.exec(sections[0].locator)?.[1] ?? String(lesson.position);

  return (
    <LessonLayout
      slug={lesson.slug}
      title={lesson.title}
      number={number}
      meta={`${pathway.title}, lesson ${lesson.position} of ${countRes.count ?? lesson.position}`}
      // the step-by-step lesson sends a learner who has not started the pathway back here
      backHref={enrolled ? `/lesson/${lesson.slug}` : `/pathways/${pathway.slug}`}
      backLabel={enrolled ? "Back to the lesson" : "Back to the pathway"}
      objectives={lesson.objectives ?? []}
      sections={sections.map(({ key, title, locator }) => ({ key, title, locator }))}
      reachedKey={progressRes.data?.section_reached ?? null}
      tutor={tutor}
    >
      {source && (
        <p className="mb-8 text-small text-text-2">
          From {source.title}
          {source.authors?.length ? `, by ${source.authors.join(", ")}` : ""}
        </p>
      )}
      <Reading sections={sections} levels={levels} />
      <div className="mt-12 border-t-2 border-text pt-6">
        {enrolled ? <Link href={`/lesson/${lesson.slug}`} className={`${BUTTON} ${PRIMARY}`}>
          {finished ? "Do the lesson again" : "Do the lesson step by step"}
        </Link> : (
          <form action={enroll.bind(null, pathway.slug, lesson.slug)}>
            <SubmitButton>Do the lesson step by step</SubmitButton>
          </form>
        )}
      </div>
      {source && <SourceFooter source={source} />}
    </LessonLayout>
  );
}
