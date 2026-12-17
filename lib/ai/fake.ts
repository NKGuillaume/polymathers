import "server-only";
import { createHash } from "node:crypto";
import type { AiProvider, GradeInput, TutorInput, Usage } from "./provider";

const usage: Usage = { model: "fake", inputTokens: 0, outputTokens: 0 };

function unitVector(text: string, dims = 1536): number[] {
  // xorshift32 seeded by sha256 of the text
  let s = createHash("sha256").update(text).digest().readUInt32LE(0) || 1;
  const v = Array.from({ length: dims }, () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 0xffffffff - 0.5;
  });
  const n = Math.hypot(...v);
  return v.map((x) => x / n);
}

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
  tutorStream(i: TutorInput) {
    const id = /<chunk id="([^"]+)"/.exec(i.input)?.[1];
    const text = id ? `Fake answer [[chunk:${id}]]` : "Fake answer";
    async function* gen() { yield text; }
    return { stream: gen(), usage: Promise.resolve(usage) };
  }
  async embed(texts: string[]) {
    return texts.map((t) => unitVector(t));
  }
}
