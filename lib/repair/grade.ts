import "server-only";
import { z } from "zod";
import { bank } from "./bank";

const request = z.object({
  kind: z.enum(["expression", "algorithm"]),
  index: z.number().int().nonnegative(),
  stage: z.enum(["repair", "diagnostic", "contrast", "verify", "boundary", "hint"]),
  line: z.number().int().nonnegative().nullable(),
  repair: z.string().max(32).optional(),
  verified: z.string().max(128).optional(),
  answer: z.string().max(128),
}).strict();

export type Request = z.infer<typeof request>;
export type Kind = Request["kind"];
type Stage = Request["stage"];
export type Prompt = { question: string; answers: string[] };
export type Result = {
  message: string;
  stage: Stage;
  probe?: Prompt;
  complete?: boolean;
  miss?: string;
  invalid?: boolean;
  corrected?: string;
};

export function present(kind: Kind, index: number) {
  const { prompt, lines, choices, evidence, spoken } = bank[kind][index];
  return { prompt, lines, choices, evidence, spoken };
}

function polynomial(text: string, variable: string) {
  const normalized = text.trim().replaceAll("−", "-").replaceAll("²", "^2").replaceAll("³", "^3").replaceAll("×", "*");
  const parts = /^([+-]?)\s*(\d{1,6}(?:\.\d{1,6})?)?(?:\s*(\*?)\s*([xt])(?:\s*\^\s*([123]))?)?$/.exec(normalized);
  if (!parts || (!parts[2] && !parts[4]) || (parts[3] && !parts[2]) || (parts[4] && parts[4] !== variable)) return null;
  const coefficient = Number((parts[1] || "") + (parts[2] ?? "1"));
  return coefficient && parts[4] ? coefficient + variable + "^" + (parts[5] ?? "1") : String(coefficient);
}

export function evaluateRepair(input: unknown): Result {
  const parsed = request.safeParse(input);
  if (!parsed.success) throw new Error("Invalid repair request");
  const { kind, index, stage, line, answer } = parsed.data;
  const item = bank[kind][index];
  if (!item) throw new Error("Unknown repair");
  const ask = (next: "diagnostic" | "contrast" | "verify" | "boundary", message: string): Result => {
    const [question, answers] = item[next]!;
    return { stage: next, message, probe: { question, answers } };
  };
  const invalid = (message: string): Result => ({ stage, message, invalid: true });
  if (stage === "hint") {
    if (line === null || !item.hints[line]) throw new Error("Unknown hint");
    return { stage: "repair", message: item.hints[line] };
  }
  if (stage !== "repair") {
    if (stage === "verify" || stage === "boundary") {
      if (line !== item.at || parsed.data.repair !== item.choices[item.key]) return invalid("Check the repair first.");
      if (stage === "boundary" && parsed.data.verified !== item.verify[1][item.verify[2]]) return invalid("Test the changed case first.");
    }
    const probe = item[stage];
    if (!probe || !probe[1].includes(answer)) return invalid("Choose one of the answers shown.");
    const right = answer === probe[1][probe[2]];
    const message = (right ? "Yes. " : "Look again. ") + probe[3];
    if (stage === "diagnostic" || stage === "contrast") return { stage: "repair", message };
    if (!right) return { ...ask(stage, message), miss: stage };
    return stage === "verify" && item.boundary ? ask("boundary", message) : { stage, message, complete: true };
  }
  if (line === null || line >= item.lines.length) return invalid("Select the part to replace.");
  if (answer.length > 32) return invalid("Use a shorter term or a tile.");
  const math = kind === "expression";
  const variable = item.lines.some(value => value.includes("t")) ? "t" : "x";
  const normal = (value: string) => math ? polynomial(value, variable) : value;
  const value = normal(answer);
  const choice = item.choices.findIndex(option => normal(option) === value);
  if (value === null || (!math && choice < 0)) return invalid(math
    ? "Use one number or term with " + variable + ", such as 2.0 or 3*" + variable + "^2. You can also choose a tile."
    : "Choose a replacement line.");
  const located = line === item.at;
  const fixed = choice === item.key;
  if (located && fixed) return { ...ask("verify", item.reason), corrected: item.choices[item.key] };
  const miss = !located ? (fixed ? "location" : "both") : "replacement";
  const detail = located ? "You found the right part. " + (item.errors[choice] || "This term still fails the rule. " + item.hints[1])
    : (fixed ? "Keep that replacement. " : "Check the location first. ") + item.location[line];
  const contrast = item.contrast && (fixed || (located && choice === item.contrastChoice));
  return { ...ask(contrast ? "contrast" : "diagnostic", detail), miss };
}
