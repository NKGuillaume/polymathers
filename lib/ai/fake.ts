import "server-only";
import type { AiProvider, GradeInput, Usage } from "./provider";

const usage: Usage = { model: "fake", inputTokens: 0, outputTokens: 0 };

export class FakeProvider implements AiProvider {
  async grade(i: GradeInput) {
    return {
      criteria: i.rubric.map((r) => ({ criterion: r.criterion, score: 0.8, comment: "Fake comment" })),
      strengths: ["Fake strength"],
      misconceptions: [],
      feedback: "Fake feedback",
      usage,
    };
  }
}
