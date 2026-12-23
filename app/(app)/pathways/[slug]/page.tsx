import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Plate } from "@/components/Plate";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { Pending, RowLink } from "@/components/ui/Pending";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { serverClient } from "@/lib/supabase/server";
import { enroll } from "./actions";

export const metadata: Metadata = { title: "Pathway · Polymathers" };

type Lesson = { id: string; slug: string; title: string; position: number; sections: { concept?: string }[]; lesson_concepts: { concepts: { slug: string; name: string } | null }[] };
const taughtIdeas = (l: Lesson) => {
  const place = (slug: string) => l.sections.findIndex((s) => s.concept === slug);
  return l.lesson_concepts.flatMap((c) => c.concepts ?? []).sort((a, b) => place(a.slug) - place(b.slug));
};

export default async function PathwayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  // RLS: curated or own pathways, published lessons, own enrolment and progress
  const { data: pathway, error } = await learn.from("pathways").select("id, title, objectives, subjects(slug, name), sources(title, authors, license, url, attribution)").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`pathway lookup failed: ${error.message}`);
  if (!pathway) notFound();
  const [lessonsRes, enrolRes] = await Promise.all([
    learn.from("lessons").select("id, slug, title, position, sections, lesson_concepts(concepts(slug, name))").eq("pathway_id", pathway.id).eq("status", "published").order("position"),
    learn.from("enrollments").select("pathway_id").eq("pathway_id", pathway.id).eq("user_id", user.id).maybeSingle(),
  ]);
  if (lessonsRes.error) throw new Error(`lesson lookup failed: ${lessonsRes.error.message}`);
  if (enrolRes.error) throw new Error(`enrolment lookup failed: ${enrolRes.error.message}`);
  const lessons = lessonsRes.data as unknown as Lesson[];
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
  const subject = pathway.subjects as unknown as { slug: string; name: string } | null;
  const count = `${done.size} of ${lessons.length} lessons`;

  return (
    <div className="max-w-[960px] px-4 py-6 md:px-12 md:py-12">
      <div className="grid items-center gap-x-12 gap-y-6 md:grid-cols-[5fr_6fr]">
        <Plate slug={slug} subject={subject?.slug} done={done.size} total={lessons.length} className="aspect-[2/1] md:aspect-[4/3]" />
        <div>
          <h1 className="text-display-sm text-balance wrap-break-word md:text-display">{pathway.title}</h1>
          <p className="mt-3 text-text-2">
            {subject && <span>{subject.name}, </span>}
            <span className="tabular-nums">{enrolled ? count : `${lessons.length} lessons`}</span>
          </p>
          <div className="mt-6 [&_a]:min-h-12 [&_a]:px-6 [&_button]:min-h-12 [&_button]:px-6">
            {!enrolled ? (
              <form action={enroll.bind(null, slug, null)}>
                <SubmitButton>Start lesson 1</SubmitButton>
              </form>
            ) : next ? (
              <Link href={`/lesson/${next.slug}`} className={`${BUTTON} ${PRIMARY}`}>
                {done.size ? "Continue" : "Start"}
                <Pending />
              </Link>
            ) : (
              <p className="font-semibold">Every lesson done. Reviews keep it fresh.</p>
            )}
          </div>
        </div>
      </div>

      {!enrolled && !!pathway.objectives?.length && (
        <section aria-labelledby="objectives" className="mt-12">
          <h2 id="objectives" className="text-heading">
            By the end you can
          </h2>
          <ul className="mt-3 grid list-disc gap-2 pl-6 md:max-w-(--measure)">
            {(pathway.objectives as string[]).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="mt-12 text-heading">Lessons</h2>
      <ol className="-mx-2 mt-3 max-w-[720px]">
        {lessons.map((l, i) => {
          const isDone = done.has(l.id);
          const here = enrolled && l === next;
          return (
            <li key={l.id} className="relative">
              {i < lessons.length - 1 && <span aria-hidden="true" className={`pointer-events-none absolute top-11 -bottom-3 left-[25px] z-1 w-0.5 ${isDone ? "bg-text" : "bg-line"}`} />}
              <RowLink href={`/lesson/${l.slug}`} className="flex min-h-14 items-start gap-4 py-3">
                {/* state is a mark: ink done, yellow here, outline to come (DESIGN.md Progress cells) */}
                <span
                  className={`relative z-2 grid size-9 shrink-0 place-items-center border-[1.5px] text-small font-bold tabular-nums ${
                    isDone ? "border-text bg-text text-ground" : here ? "border-accent-edge bg-accent text-on-accent" : "border-field bg-ground text-text-2"
                  }`}
                >
                  {l.position}
                </span>
                <span className="min-w-0 flex-1 pt-1">
                  <span className="block text-title">{l.title}</span>
                  <span className="mt-0.5 block text-small text-text-2">{taughtIdeas(l).map((c) => c.name).join(", ")}</span>
                </span>
                {isDone && <span className="pt-2 text-label text-text-2">Done</span>}
              </RowLink>
            </li>
          );
        })}
      </ol>
      {pathway.sources && <SourceFooter source={pathway.sources as unknown as Source} className="mt-12 max-w-(--measure)" />}
    </div>
  );
}
