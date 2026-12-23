import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Plate } from "@/components/Plate";
import { RowLink } from "@/components/ui/Pending";
import { STARTS, starts } from "@/lib/starts";
import { serverClient } from "@/lib/supabase/server";
import { PathwayList } from "./PathwayList";

export const metadata: Metadata = { title: "Pathways · Polymathers" };

export default async function PathwaysPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  // RLS: curated or own pathways, published lessons, own enrolments and progress
  const [pathways, lessons, enrolments, progress] = await Promise.all([
    learn.from("pathways").select("id, slug, title, subjects(slug, name)").order("title"),
    // shortcut: reads every published lesson to count and search them; use a search index when the catalog grows past a few hundred
    learn.from("lessons").select("id, title, pathway_id").eq("status", "published").order("position"),
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id),
    learn.from("lesson_progress").select("lesson_id").eq("user_id", user.id).not("completed_at", "is", null),
  ]);
  for (const r of [pathways, lessons, enrolments, progress]) if (r.error) throw new Error(`pathways lookup failed: ${r.error.message}`);

  const done = new Set(progress.data!.map((p) => p.lesson_id as string));
  const enrolled = new Set(enrolments.data!.map((e) => e.pathway_id as string));
  const rows = pathways
    .data!.map((p) => {
      const subject = p.subjects as unknown as { slug: string; name: string } | null;
      const own = lessons.data!.filter((l) => l.pathway_id === p.id);
      return {
        slug: p.slug as string,
        title: p.title as string,
        subject: subject?.name ?? "Your own",
        subjectSlug: subject?.slug,
        lessons: own.map((l) => l.title as string),
        done: own.filter((l) => done.has(l.id)).length,
        enrolled: enrolled.has(p.id),
      };
    })
    .filter((p) => p.lessons.length > 0); // a pathway with no published lessons has nothing to study
  const going = rows.filter((p) => p.enrolled && p.done < p.lessons.length).sort((a, b) => b.done - a.done);
  const first = going.length ? going.slice(0, 3) : starts(rows); // a few; the rest are under their subject

  const begin = (
    <section aria-labelledby="first" className="mt-12">
      <h2 id="first" className="text-heading">
        {going.length ? "In progress" : "Good places to start"}
      </h2>
      <ul className="-mx-2 mt-3 grid gap-1 sm:grid-cols-3 sm:gap-3">
        {first.map((p) => (
          <li key={p.slug}>
            <RowLink href={`/pathways/${p.slug}`} className="flex h-full items-center gap-4 py-2 sm:block sm:pb-4">
              <Plate slug={p.slug} subject={p.subjectSlug} done={p.done} total={p.lessons.length} className="aspect-[4/3] w-28 shrink-0 sm:w-full" />
              <span className="block min-w-0 sm:mt-3">
                <span className="block text-title">{p.title}</span>
                <span className="mt-1 block text-small text-text-2 tabular-nums">{going.length ? `${p.subject}, ${p.done} of ${p.lessons.length} lessons` : (STARTS[p.slug] ?? p.subject)}</span>
              </span>
            </RowLink>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-[960px] px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-display-sm md:text-display">Pathways</h1>
      {rows.length === 0 ? <p className="mt-3 text-text-2">No pathways yet.</p> : rows.length > first.length ? <PathwayList rows={rows}>{begin}</PathwayList> : begin}
    </div>
  );
}
