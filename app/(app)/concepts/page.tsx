import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ConceptGraph } from "@/components/graph/ConceptGraph";
import { currentUser } from "@/lib/auth/current-user";
import { needsPractice, readyToLearn, statusOf } from "@/lib/concept-graph";
import { conceptData } from "@/lib/concepts";
import type { ConceptState } from "@/lib/pks/level";
import { allRows } from "@/lib/supabase/all";
import { serverClient } from "@/lib/supabase/server";
import { dueLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Concept graph · Polymathers" };

type Asked = { view?: string | string[]; at?: string | string[] };

export default async function ConceptsPage({ searchParams }: { searchParams: Promise<Asked> }) {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();
  const [{ graph, pathways, info, prereqs }, states, enrolled, profile, asked] = await Promise.all([
    conceptData(supabase),
    allRows<ConceptState & { concept_id: string }>("progress lookup", (from, to) => learn.from("concept_state").select("concept_id, mastery, evidence_count, due").eq("user_id", user.id).order("concept_id").range(from, to)),
    learn.from("enrollments").select("pathways!inner(slug)").eq("user_id", user.id).overrideTypes<{ pathways: { slug: string } }[], { merge: false }>(),
    learn.from("profiles").select("timezone").eq("user_id", user.id).maybeSingle(),
    searchParams,
  ]);
  if (enrolled.error) throw new Error(`enrolment lookup failed: ${enrolled.error.message}`);
  if (profile.error) throw new Error(`time zone lookup failed: ${profile.error.message}`);

  const known = states.filter((s) => info[s.concept_id]);
  const status = Object.fromEntries(known.map((s) => [s.concept_id, statusOf(s, now)]));
  const slugs = new Set(pathways.map((p) => p.slug));
  const view = typeof asked.view === "string" && (asked.view === "mine" || slugs.has(asked.view)) ? asked.view : "all";
  return (
    <ConceptGraph
      graph={graph}
      pathways={pathways}
      info={info}
      enrolled={enrolled.data.map((e) => e.pathways.slug).filter((s) => slugs.has(s))}
      status={status}
      ready={[...readyToLearn(Object.keys(info), prereqs, status)]}
      weak={known.filter((s) => needsPractice(s, now)).map((s) => s.concept_id)}
      review={Object.fromEntries(known.flatMap((s) => (s.due ? [[s.concept_id, dueLabel(profile.data?.timezone, new Date(s.due), now)]] : [])))}
      start={{ view, at: typeof asked.at === "string" ? asked.at : null }}
    />
  );
}
