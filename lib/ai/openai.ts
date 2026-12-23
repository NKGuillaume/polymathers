import "server-only";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import { serverEnv } from "@/lib/env";
import { buildGradePrompt, GRADE_MAX_OUTPUT_TOKENS } from "./grader";
import type { AiProvider, GradeInput, GradeView, Usage } from "./provider";

// built per request: a criterion name outside the rubric would silently score 0
const gradeSchema = (names: string[]) =>
  z.object({
    criteria: z.array(z.object({ criterion: z.enum(names as [string, ...string[]]), score: z.number(), comment: z.string() })),
    strengths: z.array(z.string()),
    misconceptions: z.array(z.string()),
    feedback: z.string(),
  });

export class OpenAiProvider implements AiProvider {
  private client() {
    const e = serverEnv();
    return new OpenAI({ apiKey: e.OPENAI_API_KEY, baseURL: e.OPENAI_BASE_URL });
  }

  async grade(i: GradeInput): Promise<GradeView & { usage: Usage }> {
    const model = serverEnv().GRADER_MODEL;
    const { instructions, input } = buildGradePrompt(i);
    const r = await this.client().responses.parse({
      model,
      instructions,
      input,
      store: false,
      max_output_tokens: GRADE_MAX_OUTPUT_TOKENS,
      text: { format: zodTextFormat(gradeSchema(i.rubric.map((r) => r.criterion)), "grade") },
    });
    if (!r.output_parsed) throw new Error("grader returned no structured output");
    return {
      ...r.output_parsed,
      usage: { model, inputTokens: r.usage?.input_tokens ?? 0, outputTokens: r.usage?.output_tokens ?? 0 },
    };
  }
}
