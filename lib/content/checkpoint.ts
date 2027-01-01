import { exerciseSlug, isCheckpoint, type Exercise, type LessonDoc } from "./schema";

const SHARED_WORDS_LIMIT = 0.4;
const FEWEST_WORDS_TO_JUDGE = 5;
const NOT_LETTERS = /[^\p{L}\s]/gu;
const SMALL_WORDS = new Set("a an the of is it to and in on at by for from with that this does do what which how you your one no not be are or as so its s".split(" "));

function textOf(question: Exercise): string {
  const texts = [question.prompt];
  if (question.format === "steps") texts.push(...question.parts.map((part) => part.ask));
  if (question.format === "blanks") texts.push(question.text);
  if (question.format === "fix") texts.push(...question.lines);
  if (question.format === "order" || question.format === "link") texts.push(...question.items);
  if (question.format === "sort") texts.push(...Object.values(question.groups).flat());
  if (question.format === "choice") texts.push(...question.options.map((option) => option.text));
  return texts.join(" ");
}

const wordsOf = (question: Exercise) =>
  new Set(textOf(question).toLowerCase().replace(/['’]/g, "").replace(NOT_LETTERS, " ").split(/\s+/).filter((word) => word && !SMALL_WORDS.has(word)));

function sharedWords(one: Set<string>, other: Set<string>): number {
  if (Math.min(one.size, other.size) < FEWEST_WORDS_TO_JUDGE) return 0;
  const shared = [...one].filter((word) => other.has(word)).length;
  return shared / (one.size + other.size - shared);
}

export function checkpointProblems(lesson: LessonDoc, lessons: LessonDoc[]): string[] {
  if (!isCheckpoint(lesson)) return /checkpoint/i.test(lesson.title) ? ['a checkpoint\'s title starts with "Checkpoint:", or the app treats it as an ordinary lesson'] : [];
  const earlier = lessons.filter((other) => other.pathway === lesson.pathway && other.position < lesson.position);
  const lastCheckpoint = Math.max(0, ...earlier.filter(isCheckpoint).map((other) => other.position));
  const unit = earlier.filter((other) => other.position > lastCheckpoint);
  const taught = new Set(unit.flatMap((other) => other.exercises.filter((exercise) => exercise.kind === "end_check").map((exercise) => exercise.concept)));
  const asked = new Set(lesson.exercises.filter((exercise) => exercise.kind === "end_check").map((exercise) => exercise.concept));
  const practiced = new Set(lesson.exercises.map((exercise) => exercise.concept));
  const questions = earlier.flatMap((other) => other.exercises.map((exercise) => ({ slug: exerciseSlug(other.slug, exercise), prompt: exercise.prompt, words: wordsOf(exercise) })));
  return [
    ...lesson.concepts.filter((idea) => !taught.has(idea)).map((idea) => `a checkpoint asks about what its unit taught, and no lesson of it asks about "${idea}"`),
    ...unit.filter((other) => !other.concepts.some((idea) => practiced.has(idea))).map((other) => `a checkpoint covers every lesson of its unit, and none of its questions is about "${other.slug}"`),
    ...lesson.concepts.filter((idea) => !asked.has(idea)).map((idea) => `a checkpoint asks its own questions, and none is about "${idea}"`),
    ...lesson.exercises.flatMap((exercise) => {
      const words = wordsOf(exercise);
      const [closest] = questions.map((question) => ({ ...question, alike: sharedWords(words, question.words) })).toSorted((one, other) => other.alike - one.alike);
      return closest?.alike >= SHARED_WORDS_LIMIT ? [`"${exercise.key}" is too close to "${closest.slug}" ("${closest.prompt}"): a checkpoint needs a new problem, not a lesson's question with new numbers`] : [];
    }),
  ];
}
