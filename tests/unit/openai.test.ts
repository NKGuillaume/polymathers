import { beforeEach, describe, expect, it, vi } from "vitest";

const create = vi.fn();
const embCreate = vi.fn();
const parse = vi.fn();
vi.mock("openai", () => ({
  default: class { responses = { create, parse }; embeddings = { create: embCreate }; },
}));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ TUTOR_MODEL: "gpt-6.3-astra", GRADER_MODEL: "gpt-6.1-terra", EMBED_MODEL: "text-embedding-3-small", OPENAI_API_KEY: "k" }) }));
import { OpenAiProvider } from "@/lib/ai/openai";

const events = (evs: unknown[]) => (async function* () { for (const e of evs) yield e; })();
const delta = { type: "response.output_text.delta", delta: "hi" };
beforeEach(() => { create.mockReset(); embCreate.mockReset(); parse.mockReset(); });

async function drain(s: AsyncIterable<string>) { for await (const _ of s) void _; }

describe("tutorStream usage", () => {
  it.each(["response.completed", "response.incomplete", "response.failed"])("resolves on %s", async (type) => {
    create.mockResolvedValue(events([delta, { type, response: { usage: { input_tokens: 3, output_tokens: 4 } } }]));
    const { stream, usage } = new OpenAiProvider().tutorStream({ instructions: "i", input: "x" });
    await drain(stream);
    expect(await usage).toEqual({ model: "gpt-6.3-astra", inputTokens: 3, outputTokens: 4 });
    expect(create.mock.calls[0][0]).toMatchObject({ store: false, max_output_tokens: 1200 });
  });
  it("rejects when the stream ends without usage", async () => {
    create.mockResolvedValue(events([delta]));
    const { stream, usage } = new OpenAiProvider().tutorStream({ instructions: "i", input: "x" });
    await drain(stream);
    await expect(usage).rejects.toThrow(/without usage/);
  });
  it("rejects on consumer break", async () => {
    create.mockResolvedValue(events([delta, delta]));
    const { stream, usage } = new OpenAiProvider().tutorStream({ instructions: "i", input: "x" });
    for await (const _ of stream) { void _; break; }
    await expect(usage).rejects.toThrow(/without usage/);
  });
});

describe("grade / embed", () => {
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
  it("embed rejects wrong dimensions", async () => {
    embCreate.mockResolvedValue({ data: [{ embedding: [1, 2, 3] }] });
    await expect(new OpenAiProvider().embed(["a"])).rejects.toThrow(/1536/);
  });
  it("embed accepts 1536 dims", async () => {
    embCreate.mockResolvedValue({ data: [{ embedding: new Array(1536).fill(0) }] });
    expect(await new OpenAiProvider().embed(["a"])).toHaveLength(1);
  });
});
