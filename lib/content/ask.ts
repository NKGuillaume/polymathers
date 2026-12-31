import { z } from "zod";
import { PlaneSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
const guessKey = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be a lowercase key");
export const CODE_WIDTH = 64;
export const CodeSchema = z.array(z.string().max(CODE_WIDTH, `a line of code is at most ${CODE_WIDTH} characters`)).min(1).max(8);

const ViewSchema = z
  .strictObject({ t: words, says: words.optional(), plane: PlaneSchema.optional(), code: CodeSchema.optional(), lit: z.array(z.number().int().min(0)).optional() })
  .refine((view) => view.says || view.plane || view.code, "a view shows words, a picture or code")
  .refine((view) => (view.lit ?? []).every((line) => line < (view.code?.length ?? 0)), "a lit line is not in the code");

export const askShape = {
  guess: guessKey.optional(),
  after: z.strictObject({ guess: guessKey, says: z.record(z.string(), words) }).optional(),
  views: z.array(ViewSchema).max(2).default([]),
  options: z.array(z.strictObject({ t: words, right: z.boolean().optional(), note: words.optional() })).min(2).max(4),
  then: words.optional(),
};
export const AskPartsSchema = z.strictObject(askShape);
export type Ask = z.infer<typeof AskPartsSchema>;

export function askProblems(ask: Ask): string[] {
  const problems: string[] = [];
  const isGuess = ask.guess !== undefined;
  const right = ask.options.filter((option) => option.right).length;
  if (new Set(ask.options.map((option) => option.t)).size !== ask.options.length) problems.push("options must differ");
  if (isGuess && (right || ask.then || ask.after || ask.options.some((option) => option.note))) problems.push("a guess is never judged: leave out right, note, after and then");
  if (!isGuess && right !== 1) problems.push("exactly one option must be right");
  if (!isGuess && ask.options.some((option) => !option.note)) problems.push("every option needs a note that answers it");
  if (!isGuess && !ask.then) problems.push("the idea that follows is missing (then)");
  return problems;
}

export function guessProblems(asks: Ask[]): string[] {
  const guesses = new Map<string, string[]>();
  const problems: string[] = [];
  const answered = new Set(asks.map((ask) => ask.after?.guess));
  for (const { guess, after, options } of asks) {
    if (guess && guesses.has(guess)) problems.push(`two guesses are called "${guess}"`);
    if (guess) guesses.set(guess, options.map((option) => option.t));
    if (!after) continue;
    const asked = guesses.get(after.guess);
    if (!asked) problems.push(`"${after.guess}" is answered before it is asked`);
    else if (asked.toSorted().join("|") !== Object.keys(after.says).toSorted().join("|")) problems.push(`"${after.guess}" needs one reply for each option`);
  }
  for (const guess of guesses.keys()) if (!answered.has(guess)) problems.push(`the guess "${guess}" is never answered`);
  return problems;
}
