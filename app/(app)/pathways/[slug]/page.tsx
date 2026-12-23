import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { serverClient } from "@/lib/supabase/server";
import { enroll } from "./actions";
import { EnrollButton } from "./enroll-button";

export const metadata: Metadata = { title: "Pathway · Polymathers" };

type Lesson = { id: string; slug: string; title: string; position: number };

export default async function PathwayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  // RLS: curated or own pathways, published lessons, own enrolment and progress
  const { data: pathway, error } = await learn.from("pathways").select("id, title, objectives, subjects(name), sources(title, authors, license, url, attribution)").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`pathway lookup failed: ${error.message}`);
  if (!pathway) notFound();
  const [lessonsRes, enrolRes] = await Promise.all([
    learn.from("lessons").select("id, slug, title, position").eq("pathway_id", pathway.id).eq("status", "published").order("position"),
    learn.from("enrollments").select("pathway_id").eq("pathway_id", pathway.id).eq("user_id", user.id).maybeSingle(),
  ]);
  if (lessonsRes.error) throw new Error(`lesson lookup failed: ${lessonsRes.error.message}`);
  if (enrolRes.error) throw new Error(`enrolment lookup failed: ${enrolRes.error.message}`);
  const lessons: Lesson[] = lessonsRes.data;
  if (!lessons.length) notFound(); // nothing published to study, and enroll would refuse it
  const { data: progress, error: perr } = await learn
    .from("lesson_progress")
    .select("lesson_id")
    .eq("user_id", user.id)
    .in("lesson_id", lessons.map((l) => l.id))
    .not("completed_at", "is", null);
  if (perr) throw new Error(`progress lookup failed: ${perr.message}`);

  const done = new Set(progress.map((p) => p.lesson_id as string));
  const enrolled = !!enrolRes.data;
  const next = lessons.find((l) => !done.has(l.id));
  const subject = (pathway.subjects as unknown as { name: string } | null)?.name;
  const count = `${done.size} of ${lessons.length} lessons`;

  return (
    <div className="max-w-(--measure) px-4 py-12 md:px-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">{pathway.title}</h1>
      <p className="mt-2 text-small text-text-2">
        {subject && `${subject} · `}
        <span className="tabular-nums">{lessons.length}</span> lessons
      </p>

      {enrolled && (
        <div className="mt-8">
          {/* state is a mark: ink done, yellow here, outline to come (DESIGN.md Progress cells) */}
          <div role="img" aria-label={count} className="flex flex-wrap gap-1">
            {lessons.map((l) => (
              <span
                key={l.id}
                className={`grid size-9 place-items-center border-[1.5px] text-label font-bold tabular-nums ${
                  done.has(l.id) ? "border-text bg-text text-ground" : l === next ? "border-accent-edge bg-accent text-on-accent" : "border-field text-text-2"
                }`}
              >
                {l.position}
              </span>
            ))}
          </div>
          <p className="mt-2 text-small text-text-2 tabular-nums">{count}</p>
        </div>
      )}

      <div className="mt-6">
        {!enrolled ? (
          <form action={enroll.bind(null, slug)}>
            <EnrollButton />
          </form>
        ) : (
          next && (
            <Link href={`/lesson/${next.slug}`} className={`${BUTTON} ${PRIMARY}`}>
              {done.size ? "Continue" : "Start"}
            </Link>
          )
        )}
      </div>

      {!enrolled && !!pathway.objectives?.length && (
        <section aria-labelledby="objectives" className="mt-12">
          <h2 id="objectives" className="text-heading">
            By the end you can
          </h2>
          <ul className="mt-3 grid list-disc gap-2 pl-6">
            {(pathway.objectives as string[]).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      <ol className={`border-t border-line ${enrolled ? "mt-8" : "mt-12"}`}>
        {lessons.map((l) => (
          <li key={l.id} className="border-b border-line">
            <Link href={`/lesson/${l.slug}`} className="flex min-h-11 items-center gap-3 rounded-ui px-2 py-3 hover:bg-surface-2">
              <span className="w-6 text-text-2 tabular-nums">{l.position}</span>
              <span className="flex-1">{l.title}</span>
              {done.has(l.id) && <span className="text-label text-text-2">Done</span>}
            </Link>
          </li>
        ))}
      </ol>
      {pathway.sources && <SourceFooter source={pathway.sources as unknown as Source} className="mt-12" />}
    </div>
  );
}
