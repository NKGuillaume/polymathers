import { expect, it } from "vitest";
import { checkedRecord, LONGEST_ANSWER_MS } from "@/lib/assess/answer-record";

const ID = "7ace0000-0000-4000-8000-000000000001";

it("keeps a good record", () => {
  expect(checkedRecord({ answerId: ID, milliseconds: 4200.6 })).toEqual({ answerId: ID, milliseconds: 4201 });
});

it("a page left open does not count as an hour of thinking", () => {
  expect(checkedRecord({ answerId: ID, milliseconds: LONGEST_ANSWER_MS * 2 }).milliseconds).toBe(LONGEST_ANSWER_MS);
});

it.each([undefined, null, "x", 5, {}, { answerId: "x", milliseconds: -1 }, { answerId: 5, milliseconds: "5" }, { answerId: `${ID}'`, milliseconds: NaN }, { milliseconds: Infinity }])("drops what it cannot trust: %j", (sent) => {
  expect(checkedRecord(sent)).toEqual({ answerId: null, milliseconds: null });
});
