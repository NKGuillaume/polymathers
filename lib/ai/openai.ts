import "server-only";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import { serverEnv } from "@/lib/env";
import { buildGradePrompt, GRADE_MAX_OUTPUT_TOKENS } from "./grader";
import { TUTOR_MAX_OUTPUT_TOKENS } from "./tutor";
import type { AiProvider, GradeInput, GradeView, TutorInput, Usage } from "./provider";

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

  tutorStream(i: TutorInput) {
    const model = serverEnv().TUTOR_MODEL;
    const client = this.client();
    let resolve!: (u: Usage) => void;
    let reject!: (e: unknown) => void;
    const usage = new Promise<Usage>((res, rej) => { resolve = res; reject = rej; });
    usage.catch(() => {}); // avoid unhandled rejection if the caller never awaits it
    async function* gen() {
      try {
        const events = await client.responses.create(
          { model, instructions: i.instructions, input: i.input, stream: true, store: false, max_output_tokens: TUTOR_MAX_OUTPUT_TOKENS },
          { signal: i.signal },
        );
        for await (const ev of events) {
          if (ev.type === "response.output_text.delta") yield ev.delta;
          else if (ev.type === "response.completed" || ev.type === "response.incomplete" || ev.type === "response.failed")
            resolve({ model, inputTokens: ev.response.usage?.input_tokens ?? 0, outputTokens: ev.response.usage?.output_tokens ?? 0 });
        }
      } catch (e) {
        reject(e);
        throw e;
      } finally {
        // no-op once resolved; covers abort (SDK ends iteration quietly) and consumer break
        reject(new Error("tutor stream ended without usage"));
      }
    }
    return { stream: gen(), usage };
  }

  // returns no usage: the tutor route records an estimate (characters / 4) for its query embedding; the content importer records none
  async embed(texts: string[]): Promise<number[][]> {
    const r = await this.client().embeddings.create({ model: serverEnv().EMBED_MODEL, input: texts });
    const out = r.data.map((d) => d.embedding);
    if (out.length !== texts.length || out.some((v) => v.length !== 1536)) throw new Error("embed: expected 1536-dim vectors");
    return out;
  }
}
