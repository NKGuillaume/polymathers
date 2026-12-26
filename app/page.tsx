import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { questionView } from "@/components/assess/screens";
import { Prose } from "@/components/lesson/Prose";
import { Figure } from "@/components/lesson/Figure";
import { Plate } from "@/components/Plate";
import { PlateArc } from "@/components/PlateWall";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { Wordmark } from "@/components/Wordmark";
import type { Figure as Fig } from "@/lib/content/figure";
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
  replies: [],
  typed: false,
  accept: [],
};
const WHY = "The right side is worked out first. It uses the old value, 10, and adds 5. Then the name `score` moves to 15.";

const STEPS = [
  ["Start with something you know", "Every idea opens with an everyday comparison. Then you see how the real thing works, with a picture."],
  ["Try it yourself", "Fill a gap, put steps in order or repair a line. A missed task comes back before the lesson ends."],
  ["Answer from memory", "Each lesson ends with a few questions. The ideas come back later, just before you would forget them."],
];

const search = (t: string, one: number, half: number, caption: string) => ({
  t,
  figure: {
    kind: "bars" as const,
    alt: `Two bars for a list of ${t} numbers. Looking one by one takes up to ${one.toLocaleString("en-GB")} looks. Halving takes up to ${half}.`,
    caption,
    bars: [
      { t: "Look one by one", v: one },
      { t: "Halve what is left", v: half, mark: true },
    ],
  },
});
const HALVES: Fig = {
  kind: "explore",
  alt: "Move the control to make a sorted list longer. The work of looking one by one grows with the list. The work of halving barely changes.",
  caption: "Find one number in a sorted list. How many must you look at?",
  control: "Numbers in the list",
  start: 0,
  frames: [
    search("8", 8, 4, "In a short list the two ways are close: 8 looks or 4."),
    search("64", 64, 7, "Eight times the numbers, and halving needs only three looks more."),
    search("1,024", 1024, 11, "Each time the list doubles, halving needs one more look."),
  ],
};

const SUBJECTS = [
  ["computer-science", "Computer science", "data-structures-and-algorithms", "How Programs Work, How the Web Works, Data Structures and Algorithms"],
  ["software-engineering", "Software engineering", "system-design", "System Design, The Pragmatic Programmer, A Philosophy of Software Design"],
  ["mathematics", "Mathematics", "understanding-the-derivative", "Mathematics Foundations, Probability and Statistics, Understanding the Derivative"],
  ["artificial-intelligence", "Artificial intelligence", "how-ai-works", "How AI Works, AI Engineering"],
  ["physics", "Physics", "motion-and-forces", "Motion, Forces and Energy"],
  ["philosophy", "Philosophy", "meditations", "Thinking Clearly About Big Questions, Meditations, The Republic"],
  ["psychology", "Psychology", "mind-and-behaviour", "Mind and Behaviour, Human Problem Solving"],
];

export default async function Home() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/today");
  const { data, solution } = toTask({ ...TASK, concept: TASK.key, kind: "check", dimension: "application", reference_answer: WHY, difficulty: 1 }, TASK.key);

  return (
    <>
      <div className="bg-rail">
        <header className="shell mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-6">
          <p>
            <Wordmark />
          </p>
          <Link href="/sign-in" className={`${BUTTON} ${GHOST}`}>
            Sign in
          </Link>
        </header>
      </div>
      <main id="main" className="pb-20">
        <div className="bg-rail">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-10 px-4 pt-6 pb-10 md:px-8 md:pt-10 lg:grid-cols-[7fr_6fr]">
            <div className="shell">
              <h1 className="text-poster">
                Learn it
                <br />
                by doing it
              </h1>
              <p className="mt-6 max-w-[30rem] text-read text-text-2 md:text-card">
                Short lessons that explain one idea at a time and let you try it at once. Computer science, maths, physics, philosophy, psychology, AI and software engineering.
              </p>
              <Link href="/sign-up" className={`${BUTTON} ${PRIMARY} mt-8 min-h-13 px-7 text-ui`}>
                Create an account
              </Link>
            </div>
            <section aria-label="Try a task" className="flex min-h-[420px] flex-col rounded-[20px] bg-ground px-4 md:px-6 [&_[data-bar]]:static [&_[data-bar]]:flex-wrap [&_[data-bar]]:bg-transparent">
              <Try question={questionView({ slug: TASK.key, format: "blanks", prompt: TASK.prompt, options: data, unit: null } as Parameters<typeof questionView>[0], "")} solution={solution} explanation={<Prose markdown={WHY} />} />
            </section>
          </div>
          <PlateArc />
        </div>

        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="mt-16 grid gap-x-16 gap-y-10 md:mt-24 lg:grid-cols-2">
            <div>
              <h2 className="text-display-sm text-balance md:text-display">How a lesson goes</h2>
              <ol className="mt-8 grid gap-8">
                {STEPS.map(([title, text], i) => (
                  <li key={title} className="grid grid-cols-[44px_1fr] gap-4">
                    <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-rail text-title text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-heading">{title}</h3>
                      <p className="mt-1 max-w-[30rem] text-read text-text-2">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <section aria-label="Try a picture" className="lg:justify-self-end">
              <Figure figure={HALVES} />
            </section>
          </div>

          <h2 className="mt-20 text-display-sm md:mt-28 md:text-display">What you can learn</h2>
          <ul className="mt-6 border-t border-line">
            {SUBJECTS.map(([slug, name, pathway, titles]) => (
              <li key={slug} className="grid grid-cols-[72px_1fr] items-center gap-x-4 border-b border-line py-4 md:grid-cols-[112px_5fr_6fr] md:gap-x-8">
                <Plate slug={pathway} subject={slug} done={1} total={3} className="aspect-[4/3] max-md:row-span-2" />
                <h3 className="text-title md:text-heading">{name}</h3>
                <p className="text-small text-text-2 md:text-ui">{titles}</p>
              </li>
            ))}
          </ul>

          <div className="shell mt-20 flex flex-col items-start gap-6 rounded-[20px] p-6 md:mt-28 md:flex-row md:items-center md:justify-between md:p-12">
            <h2 className="text-display-sm text-balance md:text-display">Start with one small task</h2>
            <Link href="/sign-up" className={`${BUTTON} ${PRIMARY} min-h-13 shrink-0 px-7 text-ui`}>
              Create an account
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
