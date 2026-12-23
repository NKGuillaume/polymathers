import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { questionView } from "@/components/assess/screens";
import { Prose } from "@/components/lesson/Prose";
import { PlateWall } from "@/components/PlateWall";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { toTask } from "@/lib/content/task";
import { serverClient } from "@/lib/supabase/server";
import { Try } from "./try";

export const metadata: Metadata = { description: "Short, hands-on lessons in computer science, maths, philosophy and more." };

const TASK = {
  key: "front-page",
  prompt: "Fill the gaps so that `score` ends up as 15.",
  format: "blanks" as const,
  code: true,
  text: "score = 10\nscore = {{score}} + {{5}}",
  decoys: ["10", "15"],
};
const WHY = "The right side is worked out first. It uses the old value, 10, and adds 5. Then the name `score` moves to 15.";

const STEPS = [
  ["Try first", "Every idea opens with a small task. A guess is fine. It shows you what to look for."],
  ["See how it works", "A short explanation with a picture. If you could do the task already, you skip it."],
  ["Answer from memory", "Each lesson ends with a few questions. The ideas come back later, just before you would forget them."],
];

export default async function Home() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/today");
  const { data, solution } = toTask(TASK as Parameters<typeof toTask>[0], TASK.key);

  return (
    <>
      <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-6">
        <p className="text-title font-black">Polymathers</p>
        <Link href="/sign-in" className={`${BUTTON} ${GHOST}`}>
          Sign in
        </Link>
      </header>
      <main id="main" className="mx-auto max-w-[1200px] px-4 pb-16 md:px-8">
        <div className="grid items-center gap-x-16 gap-y-8 pt-6 md:pt-12 lg:grid-cols-2">
          <div>
            <h1 className="text-display text-balance md:text-poster">Learn it by doing it</h1>
            <p className="mt-6 max-w-[30rem] text-read md:text-card">
              Short lessons that start with a task instead of a lecture. Computer science, maths, physics, philosophy, psychology, AI and software engineering.
            </p>
            <p className="mt-6">
              <Link href="/sign-up" className="inline-flex min-h-11 items-center font-semibold underline">
                Create an account
              </Link>
            </p>
          </div>
          <section aria-label="Try a task" className="flex min-h-[420px] flex-col rounded-ui border-[1.5px] border-field bg-surface px-4 md:px-6 [&_[data-bar]]:static [&_[data-bar]]:bg-transparent">
            <Try question={questionView({ slug: TASK.key, format: "blanks", prompt: TASK.prompt, options: data, unit: null } as Parameters<typeof questionView>[0], "")} solution={solution} explanation={<Prose markdown={WHY} />} />
          </section>
        </div>

        <PlateWall className="mt-16 grid-cols-4 md:grid-cols-6" />

        <h2 className="mt-16 text-heading md:text-display-sm">How a lesson goes</h2>
        <ol className="mt-6 grid gap-8 md:grid-cols-3 md:gap-12">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-text pt-4">
              <h3 className="text-title">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 text-text-2">{text}</p>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
