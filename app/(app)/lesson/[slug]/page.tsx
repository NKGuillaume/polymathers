import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LessonLayout } from "@/components/lesson/LessonLayout";
import { Reading } from "@/components/lesson/Reading";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { visibleLesson } from "@/lib/lesson";
import { serverClient } from "@/lib/supabase/server";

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
  const [sourceRes, countRes, progressRes] = await Promise.all([
    pathway.source_id
      ? learn.from("sources").select("title, authors, license, url, attribution").eq("id", pathway.source_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    learn.from("lessons").select("id", { count: "exact", head: true }).eq("pathway_id", pathway.id).eq("status", "published"),
    learn.from("lesson_progress").select("section_reached").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle(),
  ]);
  if (sourceRes.error) throw new Error(`source lookup failed: ${sourceRes.error.message}`);
  if (countRes.error) throw new Error(`lesson count failed: ${countRes.error.message}`);
  if (progressRes.error) throw new Error(`progress lookup failed: ${progressRes.error.message}`);
  if (!lesson.sections.length) throw new Error("lesson has no sections");
  const source = sourceRes.data as Source | null;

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
    >
      {source && (
        <p className="mb-8 text-small text-text-2">
          From {source.title}
          {source.authors?.length ? `, by ${source.authors.join(", ")}` : ""}
        </p>
      )}
      <Reading sections={lesson.sections} />
      {source && <SourceFooter source={source} />}
    </LessonLayout>
  );
}
