import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const root = path.resolve(__dirname, "../..");
const everyLesson = loadContent(path.join(root, "content")).lessons;
const PATHWAYS = ["mechanics-and-energy", "waves-electricity-and-modern-physics"];

const CLEARLY_LONGER = 1.15;
const MOST_GIVEN_AWAY_BY_LENGTH = 0.4;
const MOST_LESSONS_ENDING_ON_THE_MISTAKE = 0.5;
const LESSONS_FOR_EACH_FIRST_CASE_WITH_NOTHING_WRONG = 9;
const NO_LINE = 0;
const PREDICT = "What does it print?";
const FIND_THE_MISTAKE = "Which line is the mistake?";

type Exercise = (typeof everyLesson)[number]["exercises"][number];
type Choice = { right: string; wrong: string[] };

const partsOf = (exercise: Exercise) => (exercise.format === "steps" ? exercise.parts : []);
const caseOf = (exercise: Exercise) => ("case_of" in exercise ? exercise.case_of : undefined);

function choicesOf(exercise: Exercise): Choice[] {
  if (exercise.format === "choice") {
    const right = exercise.options.filter((option) => option.correct).map((option) => option.text);
    return right.length === 1 ? [{ right: right[0], wrong: exercise.options.filter((option) => !option.correct).map((option) => option.text) }] : [];
  }
  return partsOf(exercise).flatMap((part) => (part.kind === "choice" && part.right.length === 1 && part.wrong.length > 1 ? [{ right: part.right[0], wrong: part.wrong.map((option) => option.t) }] : []));
}

const lengthsOf = (choice: Choice) => [choice.right, ...choice.wrong].map((text) => text.length).sort((a, b) => a - b);

describe.each(PATHWAYS)("%s, against the lesson guideline", (pathway) => {
  const lessons = everyLesson.filter((lesson) => lesson.pathway === pathway);
  const choices = lessons.flatMap((lesson) => lesson.exercises.flatMap(choicesOf)).filter((choice) => choice.wrong.length > 1);

  it("is not given away by the longest answer", () => {
    const clear = choices.filter((choice) => {
      const lengths = lengthsOf(choice);
      return lengths[lengths.length - 1] > CLEARLY_LONGER * lengths[lengths.length - 2];
    });
    const right = clear.filter((choice) => choice.right.length === Math.max(...lengthsOf(choice)));
    expect(clear.length).toBeGreaterThan(0);
    expect(right.length / clear.length).toBeLessThan(MOST_GIVEN_AWAY_BY_LENGTH);
  });

  it("is not given away by the shortest answer", () => {
    const clear = choices.filter((choice) => {
      const [shortest, next] = lengthsOf(choice);
      return next > CLEARLY_LONGER * shortest;
    });
    const right = clear.filter((choice) => choice.right.length === Math.min(...lengthsOf(choice)));
    expect(clear.length).toBeGreaterThan(0);
    expect(right.length / clear.length).toBeLessThan(MOST_GIVEN_AWAY_BY_LENGTH);
  });

  it("gives each task its own last hint, never the same tips for all", () => {
    const owners = new Map<string, Set<string>>();
    for (const lesson of lessons) for (const exercise of lesson.exercises) {
      if (exercise.format !== "steps" || !exercise.solved) continue;
      const hint = exercise.solved.join("\n");
      owners.set(hint, (owners.get(hint) ?? new Set()).add(`${lesson.slug}: ${caseOf(exercise) ?? exercise.key}`));
    }
    expect([...owners.values()].filter((tasks) => tasks.size > 1).map((tasks) => [...tasks])).toEqual([]);
  });

  it("shows some learners right away that nothing may be wrong", () => {
    const fine = lessons.flatMap((lesson) => lesson.exercises.filter((exercise) => !caseOf(exercise) && partsOf(exercise).some((part) => (part.kind === "line" && part.right === NO_LINE) || (part.kind === "choice" && part.right[0] === "Yes, always"))));
    expect(fine.length).toBeGreaterThanOrEqual(Math.floor(lessons.length / LESSONS_FOR_EACH_FIRST_CASE_WITH_NOTHING_WRONG));
  });

  it("does not end every lesson on the hunt for a wrong line", () => {
    const ending = lessons.filter((lesson) => {
      const tasks = lesson.exercises.filter((exercise) => exercise.kind === "check" && !caseOf(exercise));
      return partsOf(tasks[tasks.length - 1]).some((part) => part.ask === FIND_THE_MISTAKE);
    });
    expect(ending.length / lessons.length).toBeLessThan(MOST_LESSONS_ENDING_ON_THE_MISTAKE);
  });

  it("never prints the answer beside the code that the learner has to predict", () => {
    const told = lessons.flatMap((lesson) => lesson.exercises.filter((exercise) => partsOf(exercise).some((part) => part.ask === PREDICT) && "code" in exercise && Array.isArray(exercise.code) && exercise.code.some((line) => /^\s*print\(.*#/.test(line))).map((exercise) => `${lesson.slug}: ${exercise.key}`));
    expect(told).toEqual([]);
  });
});
