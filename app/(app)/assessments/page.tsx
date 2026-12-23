import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Assessment } from "@/lib/assess/session";
import { serverClient } from "@/lib/supabase/server";
import { dayIn } from "@/lib/time";

export const metadata: Metadata = { title: "Assessments · Polymathers" };

const SHOWN = 50;
type Row = Pick<Assessment, "id" | "lesson_id" | "started_at" | "finished_at" | "outcome"> & { lessons: { slug: string; title: string } | null };

export default async function AssessmentsPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const [sessions, profile] = await Promise.all([
    learn.from("assessments").select("id, lesson_id, started_at, finished_at, outcome, lessons(slug, title)").eq("user_id", user.id).order("started_at", { ascending: false }).limit(SHOWN),
    learn.from("profiles").select("timezone").eq("user_id", user.id).maybeSingle(),
  ]);
  if (sessions.error) throw new Error(`assessments lookup failed: ${sessions.error.message}`);
  const rows = sessions.data as unknown as Row[];
  const day = (at: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(new Date(dayIn(profile.data?.timezone, new Date(at))));
  const latest = new Set<string>(); // a lesson's page shows its latest result only, so older ones are not links

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-display-sm md:text-display">Assessments</h1>
      <p className="mt-3 text-text-2">Every recall and review you have taken{rows.length === SHOWN ? `, latest ${SHOWN}` : ""}. They show what to practise next. None of them is a grade.</p>
      {rows.length === 0 ? (
        <p className="mt-8">
          Nothing here yet. Each lesson ends with a short recall.{" "}
          <Link href="/pathways" className="font-semibold underline">
            Choose a pathway
          </Link>
        </p>
      ) : (
        <ul className="mt-8 border-t border-line">
          {rows.map((r) => {
            const states = Object.values(r.outcome?.concepts ?? {});
            const clear = states.filter((s) => s === "secure").length;
            const slug = r.lessons?.slug;
            const older = !!slug && latest.has(slug);
            const withdrawn = !!r.lesson_id && !slug; // RLS hides a lesson that is no longer published
            if (slug) latest.add(slug);
            const href = withdrawn ? null : slug ? (older ? null : `/lesson/${slug}/recall`) : r.finished_at ? `/review?done=${r.id}` : "/review";
            const body = (
              <>
                <span className="text-title">{r.lessons?.title ?? (withdrawn ? "A lesson that is no longer available" : "Review")}</span>
                {states.length > 0 && (
                  <span aria-hidden="true" className="flex flex-wrap gap-1 py-0.5">
                    {states.toSorted((x, y) => Number(y === "secure") - Number(x === "secure")).map((s, i) => (
                      <span key={i} className={`size-3.5 border-[1.5px] ${s === "secure" ? "border-text bg-text" : "border-field"}`} />
                    ))}
                  </span>
                )}
                <span className="text-small text-text-2 tabular-nums">
                  {day(r.finished_at ?? r.started_at)}, {r.finished_at ? `${clear} of ${states.length} ideas shown` : "not finished"}
                </span>
              </>
            );
            return (
              <li key={r.id} className="border-b border-line">
                {href ? (
                  <Link href={href} className="grid min-h-11 gap-1 rounded-ui px-2 py-3 hover:bg-surface-2">
                    {body}
                  </Link>
                ) : (
                  <div className="grid min-h-11 gap-1 px-2 py-3">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
