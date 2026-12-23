import type { Metadata } from "next";
import { redirect } from "next/navigation";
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
    learn.from("pathways").select("id, slug, title, subjects(name)").order("title"),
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
      const own = lessons.data!.filter((l) => l.pathway_id === p.id);
      return {
        slug: p.slug as string,
        title: p.title as string,
        subject: (p.subjects as unknown as { name: string } | null)?.name ?? "Your own",
        lessons: own.map((l) => l.title as string),
        done: own.filter((l) => done.has(l.id)).length,
        enrolled: enrolled.has(p.id),
      };
    })
    .filter((p) => p.lessons.length > 0); // a pathway with no published lessons has nothing to study
  const going = rows.filter((p) => p.enrolled && p.done < p.lessons.length).sort((a, b) => b.done - a.done);
  const first = going.length ? going.slice(0, 4) : starts(rows); // a few; the rest are under their subject

  const begin = (
    <section aria-labelledby="first" className="mt-8">
      <h2 id="first" className="text-heading">
        {going.length ? "In progress" : "Good places to start"}
      </h2>
      <ul className="mt-3 border-t border-line">
        {first.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <RowLink href={`/pathways/${p.slug}`} className="grid min-h-11 gap-1 py-3">
              <span className="font-semibold">{p.title}</span>
              <span className="text-small text-text-2">{going.length ? `${p.done} of ${p.lessons.length} lessons` : (STARTS[p.slug] ?? p.subject)}</span>
            </RowLink>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">Pathways</h1>
      {rows.length === 0 ? <p className="mt-3 text-text-2">No pathways yet.</p> : rows.length > first.length ? <PathwayList rows={rows}>{begin}</PathwayList> : begin}
    </div>
  );
}
