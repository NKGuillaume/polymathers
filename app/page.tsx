import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { questionView } from "@/components/assess/screens";
import { Prose } from "@/components/lesson/Prose";
import { Figure } from "@/components/lesson/Figure";
import { Plate } from "@/components/Plate";
import { SubjectArt, type SubjectSlug } from "@/components/SubjectArt";
import { PlateArc } from "@/components/PlateWall";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { Wordmark } from "@/components/Wordmark";
import { currentUser } from "@/lib/auth/current-user";
import type { Figure as Fig } from "@/lib/content/figure";
import { toTask } from "@/lib/content/task";
import { serverClient } from "@/lib/supabase/server";
import { Try } from "./try";

export const metadata: Metadata = {
  title: "Polymathers | Become a polymath",
  description: "Explore maths, physics, philosophy, computer science, software engineering and AI. Connect ideas across fields and solve problems in short, interactive lessons.",
};

const TASK = {
  key: "front-page",
  prompt: "Who matches Maya’s movie mix?",
  format: "blanks" as const,
  code: false,
  text: "Maya · 2 comedies, 1 thriller\nLeo · 1 comedy, 2 thrillers\nPriya · 4 comedies, 2 thrillers\n{{Priya}} matches Maya’s mix.\n{{Leo}} matches her total.",
  decoys: [],
  replies: [],
  typed: false,
  accept: [],
};
const DEMO = [
  {
    ...TASK,
    why: "Maya and Priya both watched **two comedies for every thriller**. Leo watched the reverse. Matching ratios tells us what people watch. What would tell us what they enjoyed?",
  },
  {
    ...TASK,
    key: "movie-ratings",
    prompt: "Which film gets a higher share of positive reviews?",
    text: "Orbit earned 8 likes from 10 viewers.\nEcho earned 15 likes from 20 viewers.\n{{Orbit}} has the higher percentage.\n{{Echo}} has more likes.",
    why: "Double Orbit’s numbers to compare equal groups. That gives **16 out of 20** versus Echo’s 15. A bigger audience can make a less popular film look like the winner.",
  },
  {
    ...TASK,
    key: "movie-test",
    prompt: "Which recommendation system would you choose?",
    text: "You want more plays per suggestion.\nA gets 30 plays in 100 suggestions.\nB gets 12 plays in 30 suggestions.\nChoose {{B}}. Its play rate is {{40%}}.",
    decoys: ["A", "30%"],
    why: "B gets 4 plays per 10 suggestions and A gets 3. You just used **the same ratio idea** to compare movie tastes, weigh reviews and test a recommendation system.",
  },
];

const STEPS = [
  ["Make a prediction", "Start with a question. If a list gets eight times longer, will it take eight times as many guesses to find a number?"],
  ["Test your idea", "Change the list size from 8 to 64. Compare checking one number at a time with ruling out half the list at each step."],
  ["Try a new problem", "If you miss a question, you get another chance with a different example. Later reviews bring the idea back so you can practise using it again."],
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

const SUBJECTS: [SubjectSlug, string, string, string][] = [
  ["mathematics", "Mathematics", "How can an arrow represent someone’s taste in films?", "Represent comedies and thrillers as two coordinates. The arrows (2, 1) and (4, 2) point the same way. Doubling the viewing history changes the length, but preserves the mix."],
  ["physics", "Physics", "How can you use arrows for speed and direction to predict where a ball will land?", "Split the launch velocity into horizontal and vertical arrows. Without air resistance, gravity changes only the vertical part. The time in the air tells you how far the ball travels sideways."],
  ["computer-science", "Computer science", "How can you find a number in 1,024 sorted entries in at most 11 checks?", "Check the middle entry and discard the half that cannot contain your number. Try the slider below to see how slowly the number of checks grows."],
  ["software-engineering", "Software engineering", "What happens when a million people search at once?", "Many people may ask for the same result. A cache stores a recent answer so the service can reuse it. The trade-off is deciding how long that answer stays fresh."],
  ["artificial-intelligence", "Artificial intelligence", "How would you test whether an AI gives reliable answers?", "Save examples the model has never seen. Compare its predictions with known answers, then check whether the average hides poor results for a particular group."],
  ["philosophy", "Philosophy", "When does a good reason to believe something count as knowledge?", "A lucky guess can be true. Imagine checking a stopped clock exactly when it shows the right time. You have a true belief, but did the clock give you knowledge?"],
];

export default async function Home() {
  const supabase = await serverClient();
  const user = await currentUser(supabase).catch(() => null);
  if (user) redirect("/today");
  const puzzles = DEMO.map((task) => {
    const { data, solution } = toTask({ ...task, concept: task.key, kind: "check", dimension: "application", reference_answer: task.why, difficulty: 1 }, task.key);
    const question = questionView({ slug: task.key, format: "blanks", prompt: task.prompt, options: data, unit: null } as Parameters<typeof questionView>[0], "");
    return { question, solution, explanation: <Prose markdown={task.why} /> };
  });

  return (
    <>
      <div className="bg-rail">
        <header className="shell mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-6">
          <p>
            <Wordmark />
          </p>
          <nav aria-label="Main" className="flex items-center gap-5 text-small font-semibold">
            <a className="hidden hover:underline sm:block" href="#subjects">Subjects</a>
            <a className="hidden hover:underline md:block" href="#how">How it works</a>
            <Link href="/sign-in" className={`${BUTTON} ${GHOST}`}>
              Sign in
            </Link>
          </nav>
        </header>
      </div>
      <main id="main" className="pb-20">
        <div className="bg-rail">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-10 px-4 pt-6 pb-10 md:px-8 md:pt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
            <div className="shell">
              <h1 className="text-poster">
                Become a
                <br />
                polymath.
              </h1>
              <p className="mt-6 max-w-[30rem] text-read text-text-2 md:text-card">
                Explore six subjects through short, interactive lessons. Use a simple ratio to go from movie night to testing an algorithm.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 max-sm:[&_a]:w-full">
                <a href="#try" className={`${BUTTON} ${PRIMARY} min-h-13 px-7 text-ui`}>
                  Try the movie puzzle
                </a>
                <a href="#subjects" className={`${BUTTON} ${GHOST} min-h-13`}>Explore subjects</a>
              </div>
              <p className="mt-3 text-small text-text-2">Three free puzzles. No account needed.</p>
            </div>
            <section id="try" tabIndex={-1} aria-label="Try the movie puzzle" className="flex min-w-0 [&_form]:pt-4 scroll-mt-4 flex-col rounded-[20px] bg-ground px-4 md:px-6 [&_[data-bar]]:static [&_[data-bar]]:flex-wrap [&_[data-bar]]:bg-transparent">
              <Try puzzles={puzzles} />
            </section>
          </div>
          <PlateArc />
        </div>

        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <section id="subjects" aria-labelledby="subject-title" className="mt-16 scroll-mt-6">
            <h2 id="subject-title" className="text-display-sm text-balance md:text-display">Explore six subjects</h2>
            <p className="mt-3 text-read text-text-2">Choose a question to reveal the idea behind it.</p>
            <div className="mt-6 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SUBJECTS.map(([slug, name, question, answer]) => (
                <details key={slug} className="group rounded-[20px] border border-line bg-surface hover:border-field open:border-field">
                  <summary className="cursor-pointer list-none rounded-[20px] p-3 [&::-webkit-details-marker]:hidden">
                    <SubjectArt subject={slug} />
                    <span className="mt-4 flex items-center justify-between gap-2 px-2">
                      <span className="text-title">{name}</span>
                      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-title group-open:rotate-45 group-open:bg-accent group-open:text-on-accent">+</span>
                    </span>
                    <span className="mt-2 block px-2 pb-2 text-text-2 lg:min-h-[5rem]">{question}</span>
                  </summary>
                  <p className="mx-5 border-t border-line py-5 text-read">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div id="how" className="scroll-mt-6 mt-16 grid gap-x-16 gap-y-10 md:mt-24 lg:grid-cols-2">
            <div>
              <h2 className="text-display-sm text-balance md:text-display">How a lesson works</h2>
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

          <section aria-labelledby="next-title" className="shell mt-20 grid items-center gap-8 rounded-[20px] p-6 md:mt-24 md:grid-cols-2 md:p-12">
            <div>
              <h2 id="next-title" className="text-display-sm text-balance md:text-display">Pick up where you left off.</h2>
              <p className="mt-4 max-w-md text-read text-text-2">Your Today page keeps your next lesson and the ideas due for review in one place.</p>
              <Link href="/sign-up" className={`${BUTTON} ${PRIMARY} mt-6 min-h-13 px-7 text-ui`}>
                Create a free account
              </Link>
            </div>
            <div className="rounded-[16px] border border-field p-5">
              <p className="text-small font-bold">Today · Example study plan</p>
              {[
                ["motion-and-forces", "physics", "Review", "Speed and velocity"],
                ["understanding-the-derivative", "mathematics", "Continue", "How do we measure velocity?"],
              ].map(([pathway, subject, action, title]) => (
                <div key={pathway} className="mt-4 flex items-center gap-4 border-t border-line pt-4">
                  <Plate slug={pathway} subject={subject} className="aspect-[4/3] w-14 shrink-0 sm:w-20" />
                  <div>
                    <p className="text-small text-text-2">{action}</p>
                    <p className="font-bold">{title}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
