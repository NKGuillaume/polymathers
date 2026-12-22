import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { finishSession, startRecall } from "@/app/(app)/assess-actions";
import { QuestionScreen, ResultRows } from "@/components/assess/screens";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { blocking } from "@/lib/assess/engine";
import { resultRows } from "@/lib/assess/result";
import { lastFinished, openAssessment, prereqMap, turn } from "@/lib/assess/session";
import { visibleLesson } from "@/lib/lesson";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Lesson recall · Polymathers" };

export default async function RecallPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const found = await visibleLesson(supabase, user.id, slug);
  if (!found) notFound();
  const { lesson, pathway } = found;
  const back = `/lesson/${lesson.slug}`;

  const open = await openAssessment(supabase, user.id, lesson.id);
  if (open) {
    const t = await turn(supabase, user.id, open);
    if (t.next) return <QuestionScreen a={open} turn={t} title={lesson.title} exitHref={back} doneHref={`${back}/recall`} />;
    return (
      <Frame title="All answered" back={back}>
        <form action={finishSession.bind(null, open.id)} className="mt-6">
          <SubmitButton>See your result</SubmitButton>
        </form>
      </Frame>
    );
  }

  const done = await lastFinished(supabase, user.id, lesson.id);
  if (!done)
    return (
      <Frame title={`Recall: ${lesson.title}`} back={back}>
        <p className="mt-4">
          Answer a few questions without looking back. Pulling an idea out of memory is what makes it stick, so a hard question here is doing its job.
        </p>
        <p className="mt-3 text-text-2">
          Each question depends on your last answer. Most people see 3 to 8. It never locks the next lesson.
        </p>
        <form action={startRecall.bind(null, lesson.slug)} className="mt-6">
          <SubmitButton>Start</SubmitButton>
        </form>
      </Frame>
    );

  const learn = supabase.schema("learn");
  const [rows, prereqs, nextRes] = await Promise.all([
    resultRows(supabase, done),
    prereqMap(supabase),
    learn.from("lessons").select("slug, title, lesson_concepts(concept_id)").eq("pathway_id", pathway.id).eq("status", "published")
      .gt("position", lesson.position).order("position").limit(1).maybeSingle(),
  ]);
  if (nextRes.error) throw new Error(`next lesson lookup failed: ${nextRes.error.message}`);
  const next = nextRes.data as { slug: string; title: string; lesson_concepts: { concept_id: string }[] } | null;
  const gaps = rows.filter((r) => r.status === "gap");
  const holds = next ? blocking(gaps.map((g) => g.id), next.lesson_concepts.map((c) => c.concept_id), prereqs) : [];
  const held = gaps.filter((g) => holds.includes(g.id)).map((g) => g.name);

  const says = gaps.length === 0
    ? rows.some((r) => r.status === "unknown")
      ? "Your answers are saved. Some are still waiting to be graded."
      : "You showed every idea in this lesson from memory. Reviews will bring them back before they fade."
    : held.length
      ? `The next lesson builds on ${list(held)}. A little practice now will make it much easier.`
      : next
        ? "The next lesson doesn't depend on what you missed, so you can go on. It will come back in your reviews."
        : "What you missed will come back in your reviews.";
  const goOn = next ? { href: `/lesson/${next.slug}`, label: `Next: ${next.title}` } : { href: `/pathways/${pathway.slug}`, label: "Back to the pathway" };
  const retry = (primary: boolean) => (
    <form action={startRecall.bind(null, lesson.slug)}>
      <SubmitButton primary={primary}>Try again with new questions</SubmitButton>
    </form>
  );
  return (
    <Frame title={held.length ? "Practise a little first" : "Lesson complete"} back={back}>
      <p className="mt-4">{says}</p>
      <ResultRows rows={rows} />
      <div className="mt-8 flex flex-wrap gap-3">
        {held.length > 0 && retry(true)}
        <Link href={goOn.href} className={`${BUTTON} ${held.length ? GHOST : PRIMARY}`}>
          {held.length ? "Go on anyway" : goOn.label}
        </Link>
        {gaps.length > 0 && !held.length && retry(false)}
      </div>
    </Frame>
  );
}

const list = (names: string[]) => new Intl.ListFormat("en").format(names.map((n) => n.toLowerCase()));

function Frame({ title, back, children }: { title: string; back: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[720px] px-4 py-8 md:px-6 md:py-12">
      <Link href={back} className="mb-6 inline-flex min-h-11 items-center text-small font-semibold underline">
        Back to the lesson
      </Link>
      <h1 className="text-lesson-title-sm md:text-lesson-title">{title}</h1>
      {children}
    </div>
  );
}
