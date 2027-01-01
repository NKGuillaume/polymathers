import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ConceptGraph } from "@/components/graph/ConceptGraph";
import { currentUser } from "@/lib/auth/current-user";
import { needsPractice, readyToLearn, statusOf } from "@/lib/concept-graph";
import { conceptData } from "@/lib/concepts";
import { isInPathways, pack, partOf } from "@/lib/graph-part";
import type { ConceptState } from "@/lib/pks/level";
import { allRows } from "@/lib/supabase/all";
import { serverClient } from "@/lib/supabase/server";
import { dueLabel } from "@/lib/time";

export const metadata: Metadata = { title: "Concept graph · Polymathers" };

type Asked = { subject?: string | string[]; view?: string | string[]; at?: string | string[] };

export default async function ConceptsPage({ searchParams }: { searchParams: Promise<Asked> }) {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();
  const [{ graph, pathways, prereqs }, states, enrolled, profile, asked] = await Promise.all([
    conceptData(supabase),
    allRows<ConceptState & { concept_id: string }>("progress lookup", (from, to) => learn.from("concept_state").select("concept_id, mastery, evidence_count, due").eq("user_id", user.id).order("concept_id").range(from, to)),
    learn.from("enrollments").select("pathways!inner(slug)").eq("user_id", user.id).overrideTypes<{ pathways: { slug: string } }[], { merge: false }>(),
    learn.from("profiles").select("timezone").eq("user_id", user.id).maybeSingle(),
    searchParams,
  ]);
  if (enrolled.error) throw new Error(`enrolment lookup failed: ${enrolled.error.message}`);
  if (profile.error) throw new Error(`time zone lookup failed: ${profile.error.message}`);

  const concepts = graph.nodes.filter((node) => node.kind === "concept");
  const conceptIds = new Set(concepts.map((node) => node.id));
  const known = states.filter((s) => conceptIds.has(s.concept_id));
  const status = Object.fromEntries(known.map((s) => [s.concept_id, statusOf(s, now)]));
  const slugs = new Set(pathways.map((p) => p.slug));
  const view = typeof asked.view === "string" && (asked.view === "mine" || slugs.has(asked.view)) ? asked.view : "all";
  const at = typeof asked.at === "string" ? asked.at : null;
  const joined = enrolled.data.map((e) => e.pathways.slug).filter((slug) => slugs.has(slug));
  const inView = view === "mine" ? joined : [view];
  const askedConcept = concepts.find((node) => node.slug === at);
  const isPartEnough = view !== "all" && (!askedConcept || isInPathways(askedConcept, inView));
  return (
    <ConceptGraph
      sent={isPartEnough ? pack(partOf(graph, inView), false) : pack(graph, true)}
      pathways={pathways}
      enrolled={joined}
      status={status}
      ready={[...readyToLearn([...conceptIds], prereqs, status)]}
      weak={known.filter((s) => needsPractice(s, now)).map((s) => s.concept_id)}
      review={Object.fromEntries(known.flatMap((s) => (s.due ? [[s.concept_id, dueLabel(profile.data?.timezone, new Date(s.due), now)]] : [])))}
      start={{ view, at, subject: typeof asked.subject === "string" ? asked.subject : undefined }}
    />
  );
}
