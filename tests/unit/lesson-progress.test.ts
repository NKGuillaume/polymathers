import { expect, it } from "vitest";
import { answered, begin, readAnyway, type Flow } from "@/lib/lesson-flow";
import { ideaProgress } from "@/lib/lesson-progress";

const S = (kinds: string, section: string) => [...kinds].map((k) => ({ kind: k === "c" ? ("card" as const) : ("task" as const), section }));
const screens = [...S("cctt", "a"), ...S("ctt", "b")];

it("never goes backwards and ends full, whatever the answers are", () => {
  for (let answers = 0; answers < 4096; answers++) {
    let flow: Flow = begin(screens);
    let shares = ideaProgress(flow, screens);
    for (let n = 0; flow.at < flow.stops.length; n++) {
      const right = !!((answers >> n % 12) & 1);
      const { why } = flow.stops[flow.at];
      if (why !== "read") flow = answered(flow, screens, right);
      if (why === "try" && right && answers % 3 === 0) flow = readAnyway(flow, screens);
      flow = { ...flow, at: flow.at + 1 };
      const next = ideaProgress(flow, screens, shares);
      next.forEach((s, i) => expect(s).toBeGreaterThanOrEqual(shares[i]));
      shares = next;
    }
    expect(shares).toEqual([1, 1]);
  }
});
it("an idea is not full while one of its tasks still has to come back", () => {
  let flow = begin(screens);
  for (const right of [false, null, null, false, true]) flow = { ...(right === null ? flow : answered(flow, screens, right)), at: flow.at + 1 };
  const [a, b] = ideaProgress(flow, screens);
  expect(a).toBeLessThan(1);
  expect(b).toBe(0);
});
it("a lesson picked up at its second idea shows the first one as done", () => {
  expect(ideaProgress(begin(screens, "b"), screens)).toEqual([1, 0]);
});
