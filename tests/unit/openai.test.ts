import { beforeEach, describe, expect, it, vi } from "vitest";

const parse = vi.fn();
vi.mock("openai", () => ({
  default: class { responses = { parse }; },
}));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ GRADER_MODEL: "gpt-6.1-terra", OPENAI_API_KEY: "k" }) }));
import { OpenAiProvider } from "@/lib/ai/openai";

beforeEach(() => { parse.mockReset(); });

describe("grade", () => {
  it("sets store:false and max_output_tokens on grade", async () => {
    parse.mockResolvedValue({ output_parsed: { criteria: [], strengths: [], misconceptions: [], feedback: "" }, usage: { input_tokens: 1, output_tokens: 1 } });
    await new OpenAiProvider().grade({ prompt: "q", rubric: [{ criterion: "a", weight: 1, description: "" }], reference_answer: "r", answer: "a" });
    expect(parse.mock.calls[0][0]).toMatchObject({ store: false, max_output_tokens: 1500 });
  });
  it("restricts each graded criterion to this rubric's names", async () => {
    parse.mockResolvedValue({ output_parsed: { criteria: [], strengths: [], misconceptions: [], feedback: "" }, usage: { input_tokens: 1, output_tokens: 1 } });
    const rubric = [{ criterion: "Ordered", weight: 0.6, description: "" }, { criterion: "Sum (all)", weight: 0.4, description: "" }];
    await new OpenAiProvider().grade({ prompt: "q", rubric, reference_answer: "r", answer: "a" });
    const schema = parse.mock.calls[0][0].text.format.schema;
    expect(schema.properties.criteria.items.properties.criterion.enum).toEqual(["Ordered", "Sum (all)"]);
  });
});
