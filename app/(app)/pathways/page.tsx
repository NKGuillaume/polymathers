import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";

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
    // shortcut: reads every published lesson to count them; fine for the M1 catalog, use a count view when it grows
    learn.from("lessons").select("id, pathway_id").eq("status", "published"),
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id),
    learn.from("lesson_progress").select("lesson_id").eq("user_id", user.id).not("completed_at", "is", null),
  ]);
  for (const r of [pathways, lessons, enrolments, progress]) if (r.error) throw new Error(`pathways lookup failed: ${r.error.message}`);

  const done = new Set(progress.data!.map((p) => p.lesson_id as string));
  const enrolled = new Set(enrolments.data!.map((e) => e.pathway_id as string));
  const rows = pathways
    .data!.map((p) => {
      const own = lessons.data!.filter((l) => l.pathway_id === p.id);
      return { ...p, total: own.length, done: own.filter((l) => done.has(l.id)).length, subject: (p.subjects as unknown as { name: string } | null)?.name };
    })
    .filter((p) => p.total > 0); // a pathway with no published lessons has nothing to study

  const groups = Map.groupBy(rows, (p) => p.subject ?? "Your own");

  return (
    <div className="max-w-(--measure) px-4 py-12 md:px-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">Pathways</h1>
      {rows.length === 0 ? (
        <p className="mt-3 text-text-2">No pathways yet.</p>
      ) : (
        [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([subject, list]) => (
          <section key={subject} className="mt-10">
            <h2 className="text-heading">{subject}</h2>
            <ul className="mt-3 border-t border-line">
              {list.map((p) => (
                <li key={p.id} className="border-b border-line">
                  <Link href={`/pathways/${p.slug}`} className="grid min-h-11 gap-1 rounded-ui px-2 py-3 hover:bg-surface-2">
                    <span className="font-semibold">{p.title}</span>
                    <span className="text-small text-text-2 tabular-nums">{enrolled.has(p.id) ? `${p.done} of ${p.total} lessons` : `${p.total} lessons`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
