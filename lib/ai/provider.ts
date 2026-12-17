import "server-only";
import type { Rubric } from "@/lib/content/schema";
import { serverEnv } from "@/lib/env";
import { FakeProvider } from "./fake";
import { OpenAiProvider } from "./openai";

export type Usage = { model: string; inputTokens: number; outputTokens: number };
export type CriterionGrade = { criterion: string; score: number; comment: string };
export type GradeView = { criteria: CriterionGrade[]; strengths: string[]; misconceptions: string[]; feedback: string };
export type GradeInput = { prompt: string; rubric: Rubric; reference_answer: string; answer: string };
export type TutorInput = { instructions: string; input: string; signal?: AbortSignal };

export interface AiProvider {
  grade(i: GradeInput): Promise<GradeView & { usage: Usage }>;
  tutorStream(i: TutorInput): { stream: AsyncIterable<string>; usage: Promise<Usage> };
  embed(texts: string[]): Promise<number[][]>;
}

export function aiProvider(): AiProvider {
  return serverEnv().AI_FAKE ? new FakeProvider() : new OpenAiProvider();
}
