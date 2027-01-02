import { unitCheckpoint } from "@/lib/unit-route";
import { coreRoute, isCore } from "@/lib/daily-route";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { finishSession, startRecall, startTestOut } from "@/app/(app)/assess-actions";
import { questionView, QuestionScreen, ResultRows } from "@/components/assess/screens";
import { Plate } from "@/components/Plate";
import { PracticeCard } from "@/components/practice/PracticeCard";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { asksOncePerIdea, blocking } from "@/lib/assess/engine";
import { resultRows } from "@/lib/assess/result";
import { resultTitle } from "@/lib/assess/result-title";
import { lastFinished, openAssessment, prereqMap, turn } from "@/lib/assess/session";
import { canTestOut } from "@/lib/assess/test-out";
import { currentUser } from "@/lib/auth/current-user";
import { visibleLesson } from "@/lib/lesson";
import { lessonTabTitle } from "@/lib/page-title";
import { practiceCard } from "@/lib/practice-card";
import { serverClient } from "@/lib/supabase/server";
import { pathwayCount } from "@/lib/lesson-count";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: await lessonTabTitle((await params).slug, "checkpoint") };
}

export default async function RecallPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ "test-out"?: string }> }) {
  const { slug } = await params;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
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
  const wantsTestOut = !done && (await searchParams)["test-out"] !== undefined;
  if (wantsTestOut && (await canTestOut(supabase, user.id, lesson.id)))
    return (
      <Frame title="Show that you know it" back={back}>
        <p className="mt-4">
          Answer two harder questions on each idea in {lesson.title}. Get them all right and the lesson is done.
        </p>
        <p className="mt-3 text-text-2">You get one try at each question. The first miss ends it, and you take the lesson as normal.</p>
        <form action={startTestOut.bind(null, lesson.slug)} className="mt-6">
          <SubmitButton>Start</SubmitButton>
        </form>
      </Frame>
    );
  if (!done) {
    const ideas = await supabase.schema("learn").from("lesson_concepts").select("concept_id", { count: "exact", head: true }).eq("lesson_id", lesson.id);
    if (ideas.error) throw new Error(`idea count failed: ${ideas.error.message}`);
    const ideaCount = ideas.count ?? 0;
    const whatToExpect = unitCheckpoint(lesson.slug)
      ? "You’ll answer ten new questions from this unit. Have paper ready."
      : asksOncePerIdea(ideaCount)
        ? `You’ll answer ${ideaCount} questions, one on each idea.`
        : "Each question depends on your last answer. Most people see 3 to 8.";
    return (
      <Frame title={`Recall: ${lesson.title}`} back={back}>
        <p className="mt-4">
          Answer a few questions without looking back. Pulling an idea out of memory is what makes it stick, so a hard question here is doing its job.
        </p>
        <p className="mt-3 text-text-2">
          {whatToExpect} It never locks the next lesson.
        </p>
        <form action={startRecall.bind(null, lesson.slug)} className="mt-6">
          <SubmitButton>Start</SubmitButton>
        </form>
      </Frame>
    );
  }

  if (done.test_out && Object.values(done.outcome?.concepts ?? {}).some((status) => status !== "secure"))
    return (
      <Frame title="Take the lesson" back={back}>
        <p className="mt-4 text-read">You have not shown every idea yet, so take the lesson. Its checkpoint will ask about them again.</p>
        <ResultRows rows={await resultRows(supabase, done)} testOut />
        <Link href={back} className={`${BUTTON} ${PRIMARY} mt-8 min-h-12`}>
          Start the lesson
        </Link>
      </Frame>
    );

  const learn = supabase.schema("learn");
  const [rows, prereqs, nextRes, partsRes, doneRes, subjectRes] = await Promise.all([
    resultRows(supabase, done),
    prereqMap(supabase),
    learn.from("lessons").select("id, slug, title, lesson_concepts(concept_id)").eq("pathway_id", pathway.id).eq("status", "published")
      .gt("position", lesson.position).order("position"),
    learn.from("lessons").select("id, slug").eq("pathway_id", pathway.id).eq("status", "published"),
    learn.from("lesson_progress").select("lesson_id, completed_at, lessons!inner(pathway_id, status)").eq("user_id", user.id).eq("lessons.pathway_id", pathway.id).eq("lessons.status", "published").not("completed_at", "is", null),
    learn.from("subjects").select("slug").eq("id", pathway.subject_id).maybeSingle(),
  ]);
  for (const r of [nextRes, partsRes, doneRes, subjectRes]) if (r.error) throw new Error(`result lookup failed: ${r.error.message}`);
  const core = coreRoute(partsRes.data!);
  const total = core.length;
  const completed = new Set(doneRes.data!.map(d => d.lesson_id));
  const finished = core.filter(l => completed.has(l.id)).length;
  const mine = doneRes.data!.find((d) => d.lesson_id === lesson.id);
  const finishedJustNow = isCore(lesson) && !!mine && new Date().getTime() - Date.parse(mine.completed_at) < 120_000;
  const next = isCore(lesson) ? nextRes.data!.find(l => isCore(l) && !completed.has(l.id)) : null;
  const gaps = rows.filter((r) => r.status === "gap");
  const holds = next ? blocking(gaps.map((g) => g.id), next.lesson_concepts.map((c) => c.concept_id), prereqs) : [];
  const held = gaps.filter((g) => holds.includes(g.id)).map((g) => g.name);

  const practice = await practiceCard(supabase, user.id, done.concepts, gaps.map((gap) => gap.id), prereqs);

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
      <SubmitButton primary={primary}>{unitCheckpoint(lesson.slug) ? "Retry these ten questions" : "Try again with new questions"}</SubmitButton>
    </form>
  );
  const title = resultTitle({ ideasToPractise: gaps.length, nextLessonNeedsThem: held.length > 0, isPathwayFinished: finished === total });
  return (
    <div className="mx-auto max-w-[1080px] px-4 py-6 md:px-8 md:py-12">
      <BackLink href={back} />
      <div className="grid items-start gap-x-12 gap-y-6 md:grid-cols-[5fr_6fr]">
        <figure className="md:sticky md:top-10">
          <Plate slug={pathway.slug} subject={subjectRes.data?.slug} done={finished} total={total} showNewStrip={finishedJustNow} className="aspect-[2/1] md:aspect-[4/3]" />
          <figcaption className="mt-3 flex justify-between gap-4 text-small">
            <span className="font-semibold">{pathway.title}</span>
            <span className="shrink-0 text-text-2 tabular-nums">
              {finished} of {pathwayCount(total, pathway.slug)}
            </span>
          </figcaption>
        </figure>
        <div>
          <h1 className="text-display-sm text-balance md:text-poster">{title}</h1>
          <p className="mt-4 text-read">{says}</p>
          <ResultRows rows={rows} />
          <div className="mt-8 flex flex-wrap gap-3 [&_a]:min-h-12 [&_button]:min-h-12">
            {held.length > 0 && retry(true)}
            <Link href={goOn.href} className={`${BUTTON} ${held.length ? GHOST : PRIMARY}`}>
              {held.length ? "Go on anyway" : goOn.label}
            </Link>
            {gaps.length > 0 && !held.length && retry(false)}
          </div>
          {lesson.slug === "calc-05-power-and-sum-rules" && <Link href="/practice/repair?kind=expression" className="mt-4 inline-flex min-h-11 items-center underline">Extra practice · Fix an expression</Link>}
          {lesson.slug === "dsa-14-binary-search" && <Link href="/practice/repair?kind=algorithm" className="mt-4 inline-flex min-h-11 items-center underline">Extra practice · Fix an algorithm</Link>}
          {practice.length > 0 && <PracticeCard key={done.id} rows={practice.map((question) => ({ question: questionView(question, done.id), idea: question.concepts.name, reason: question.reason }))} />}
        </div>
      </div>
    </div>
  );
}

const list = (names: string[]) => new Intl.ListFormat("en").format(names.map((n) => n.toLowerCase()));

const BackLink = ({ href }: { href: string }) => (
  <Link href={href} className="mb-4 inline-flex min-h-11 items-center text-small font-semibold underline">
    Back to the lesson
  </Link>
);

function Frame({ title, back, children }: { title: string; back: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-[1080px] items-center gap-x-12 gap-y-6 px-4 py-6 md:min-h-[min(100dvh,820px)] md:grid-cols-[6fr_5fr] md:px-8 md:py-12">
      <div>
        <BackLink href={back} />
        <h1 className="text-display-sm text-balance md:text-display">{title}</h1>
        {children}
      </div>
      <Plate slug="review" className="order-first aspect-[2/1] md:order-none md:aspect-[4/3]" />
    </div>
  );
}
