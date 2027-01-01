import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { finishSession, startReview } from "@/app/(app)/assess-actions";
import { QuestionScreen, ResultRows } from "@/components/assess/screens";
import { Plate } from "@/components/Plate";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { resultRows } from "@/lib/assess/result";
import { COLS, dueConcepts, openAssessment, turn, type Assessment } from "@/lib/assess/session";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";
import { dueLabel } from "@/lib/time";

const UPCOMING_LIMIT = 3;

export const metadata: Metadata = { title: "Review · Polymathers" };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ done?: string | string[] }> }) {
  const { done } = await searchParams;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");
  const now = new Date();

  const open = await openAssessment(supabase, user.id, null);
  if (open) {
    const t = await turn(supabase, user.id, open);
    if (t.next) return <QuestionScreen a={open} turn={t} title="Review" exitHref="/today" doneHref={`/review?done=${open.id}`} />;
    return (
      <Page title="All answered">
        <form action={finishSession.bind(null, open.id)} className="mt-6">
          <SubmitButton>See your result</SubmitButton>
        </form>
      </Page>
    );
  }

  const [due, profile] = await Promise.all([dueConcepts(supabase, user.id, now), learn.from("profiles").select("timezone").eq("user_id", user.id).maybeSingle()]);
  if (profile.error) throw new Error(`time zone lookup failed: ${profile.error.message}`);
  const when = due.nextDue && dueLabel(profile.data?.timezone, new Date(due.nextDue), now);

  if (typeof done === "string" && /^[0-9a-f-]{36}$/i.test(done)) {
    const { data, error } = await learn.from("assessments").select(COLS).eq("id", done).eq("user_id", user.id).not("finished_at", "is", null).maybeSingle();
    if (error) throw new Error(`review result lookup failed: ${error.message}`);
    if (data) {
      const rows = await resultRows(supabase, data as Assessment);
      const kept = rows.filter((r) => r.status === "secure").length;
      return (
        <Page title="Review complete">
          <p className="mt-4">
            You ended with <span className="tabular-nums">{kept}</span> of <span className="tabular-nums">{rows.length}</span> ideas clear.
            {rows.some((r) => r.status === "gap") ? " What slipped will come back sooner." : ""}
            {when && ` Next review ${when}.`}
          </p>
          <ResultRows rows={rows} />
          <Link href="/today" className={`${BUTTON} ${PRIMARY} mt-8`}>
            Back to Today
          </Link>
        </Page>
      );
    }
  }

  if (!due.concepts.length)
    return (
      <Page title="Review">
        <p className="mt-4">Nothing to review yet. Ideas arrive here once you have answered questions about them, just before you would forget them.</p>
        <Link href="/today" className={`${BUTTON} ${PRIMARY} mt-6`}>
          Go to Today
        </Link>
        <PracticeLink />
      </Page>
    );
  return (
    <Page title={due.dueCount ? "Review" : "All caught up"}>
      <p className="mt-4">
        {due.dueCount
          ? `${due.dueCount} ${due.dueCount === 1 ? "idea is" : "ideas are"} due${due.dueCount > due.concepts.length ? `, and this review asks about ${due.concepts.length} of them` : ""}. Questions are mixed on purpose: switching between ideas helps you tell them apart.`
          : `Next review ${when}. Practise now or wait for your scheduled review.`}
      </p>
      {due.upcoming.length > 0 && (
        <section className="mt-6 rounded-[20px] border border-line bg-surface p-5" aria-labelledby="schedule">
          <h2 className="text-title" id="schedule">Coming up</h2>
          <ol className="mt-2 divide-y divide-line">
            {due.upcoming.slice(0, UPCOMING_LIMIT).map(({ name, due: date }, index) => (
              <li key={index} className="flex items-center justify-between gap-3 py-3">
                <span className="min-w-0 font-semibold wrap-anywhere">{name}</span>
                <time dateTime={date} className="shrink-0 rounded-full bg-surface-2 px-3 py-1 text-small capitalize">{dueLabel(profile.data?.timezone, new Date(date), now)}</time>
              </li>
            ))}
          </ol>
        </section>
      )}
      <form action={startReview} className="mt-6">
        <SubmitButton primary={due.dueCount > 0}>{due.dueCount ? "Start review" : "Review ahead"}</SubmitButton>
      </form>
      <PracticeLink recommend={!due.dueCount} />
    </Page>
  );
}

const PracticeLink = ({ recommend = false }: { recommend?: boolean }) => (
  <div className="mt-6 text-small text-text-2">
    {recommend && <h2 className="mb-3 text-title text-text">Keep practising between reviews</h2>}
    <Link href="/practice" className={recommend ? `${BUTTON} ${PRIMARY}` : "inline-flex min-h-11 items-center font-semibold text-text underline"}>
      Endless practice
    </Link>
    <p className="mt-2">Try a mix of questions from lessons you’ve started. Your review dates stay the same.</p>
  </div>
);

const Page = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="grid max-w-[1056px] items-start gap-x-12 gap-y-6 px-4 py-6 md:px-12 md:py-12 lg:grid-cols-[6fr_5fr]">
    <div className="[&_button]:min-h-12">
      <h1 className="text-display-sm md:text-display">{title}</h1>
      {children}
    </div>
    <figure className="order-first lg:order-none">
      <Plate slug="review" className="aspect-[5/2] lg:aspect-[4/3]" />
      <figcaption className="mt-3 text-small text-text-2">Memory fades. After each review it fades more slowly.</figcaption>
    </figure>
  </div>
);
