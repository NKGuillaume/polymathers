import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { enroll } from "@/app/(app)/pathways/[slug]/actions";
import { LessonLayout } from "@/components/lesson/LessonLayout";
import { Opened } from "@/components/lesson/Opened";
import { Reading } from "@/components/lesson/Reading";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { currentUser } from "@/lib/auth/current-user";
import type { Level } from "@/lib/content/schema";
import { explanationLevel, type ConceptState } from "@/lib/pks/level";
import { findIdeas, termCards, termsIn } from "@/lib/ideas";
import { visibleLesson } from "@/lib/lesson";
import { lessonTabTitle } from "@/lib/page-title";
import { serverClient } from "@/lib/supabase/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: await lessonTabTitle((await params).slug, "full version") };
}

export default async function ReadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  const found = await visibleLesson(supabase, user.id, slug);
  if (!found) notFound();
  const { lesson, pathway } = found;
  const [sourceRes, countRes, progressRes, stateRes, enrolRes, ideas] = await Promise.all([
    pathway.source_id
      ? learn.from("sources").select("title, authors, license, url, attribution").eq("id", pathway.source_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    learn.from("lessons").select("id", { count: "exact", head: true }).eq("pathway_id", pathway.id).eq("status", "published"),
    learn.from("lesson_progress").select("section_reached, completed_at").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
    learn.from("concept_state").select("mastery, evidence_count, due, concepts!inner(slug)").eq("user_id", user.id),
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", pathway.id).maybeSingle(),
    findIdeas(supabase, termsIn(lesson.sections)),
  ]);
  if (enrolRes.error) throw new Error(`enrolment lookup failed: ${enrolRes.error.message}`);
  const enrolled = !!enrolRes.data;
  if (sourceRes.error) throw new Error(`source lookup failed: ${sourceRes.error.message}`);
  if (countRes.error) throw new Error(`lesson count failed: ${countRes.error.message}`);
  if (progressRes.error) throw new Error(`progress lookup failed: ${progressRes.error.message}`);
  if (stateRes.error) throw new Error(`mastery lookup failed: ${stateRes.error.message}`);
  const sections = lesson.sections.filter((x) => !x.short);
  if (!sections.length) throw new Error("lesson has no sections");
  const source = sourceRes.data as Source | null;
  const finished = !!progressRes.data?.completed_at;
  const levels: Record<string, Level> = Object.fromEntries(
    stateRes.data.map((s) => [(s.concepts as unknown as { slug: string }).slug, explanationLevel(s as unknown as ConceptState)]),
  );

  const number = /§(\d+\.\d+)/.exec(sections[0].locator)?.[1] ?? String(lesson.position);

  return (
    <LessonLayout
      slug={lesson.slug}
      title={lesson.title}
      number={number}
      meta={`${pathway.title}, lesson ${lesson.position} of ${countRes.count ?? lesson.position}`}
      backHref={enrolled ? `/lesson/${lesson.slug}` : `/pathways/${pathway.slug}`}
      backLabel={enrolled ? "Back to the lesson" : "Back to the pathway"}
      objectives={lesson.objectives ?? []}
      sections={sections.map(({ key, title, locator }) => ({ key, title, locator }))}
      reachedKey={progressRes.data?.section_reached ?? null}
    >
      <Opened slug={lesson.slug} />
      {source && (
        <p className="mb-8 text-small text-text-2">
          From {source.title}
          {source.authors?.length ? `, by ${source.authors.join(", ")}` : ""}
        </p>
      )}
      {!enrolled && (
        <form action={enroll.bind(null, pathway.slug, lesson.slug)} className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-8">
          <SubmitButton>Start this lesson</SubmitButton>
          <p className="text-small text-text-2">Or read the full text below first.</p>
        </form>
      )}
      <Reading sections={sections} levels={levels} terms={termCards(ideas, lesson.slug)} />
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
