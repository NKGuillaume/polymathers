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
    const text = `Fake answer: a sequence is an ordered list of numbers${id ? ` [[chunk:${id}]]` : ""}. ${"Each term has a position. ".repeat(4)}End of fake answer.`;
    // small pieces, slowly, so markers split across deltas and Stop has time to land (e2e); ends quietly on abort like the SDK
    async function* gen() {
      for (let k = 0; k < text.length; k += 7) {
        if (i.signal?.aborted) return;
        yield text.slice(k, k + 7);
        await new Promise((r) => setTimeout(r, 60));
      }
    }
    return { stream: gen(), usage: Promise.resolve(usage) };
  }
  async embed(texts: string[]) {
    return texts.map((t) => unitVector(t));
  }
}
