import { describe, expect, it } from "vitest";
import { suggestNext, type TaughtIdea } from "@/lib/next-pathway";

const idea = (concept: string, slug: string, subject = "cs"): TaughtIdea => ({ concept, lesson: `lesson-${concept}-${slug}`, pathway: { slug, title: slug, subject } });
const taught = [idea("a", "basics"), idea("b", "basics"), idea("c", "zoo"), idea("d", "zoo"), idea("e", "apple"), idea("f", "poetry", "art"), idea("g", "logic", "maths")];
const prereqs = { c: ["a"], d: ["a", "b"], g: ["b"] };

describe("the pathway suggested at the end of another", () => {
  it("is the one that builds on the most ideas just learned", () => {
    expect(suggestNext("basics", taught, prereqs, new Set())).toEqual({ slug: "zoo", title: "zoo", ideasBuiltOn: 2 });
  });
  it("is never one the learner has finished, and can come from another subject", () => {
    const zooDone = new Set(["lesson-c-zoo", "lesson-d-zoo"]);
    expect(suggestNext("basics", taught, prereqs, new Set(["lesson-c-zoo"]))?.slug).toBe("zoo");
    expect(suggestNext("basics", taught, prereqs, zooDone)).toEqual({ slug: "logic", title: "logic", ideasBuiltOn: 1 });
  });
  it("falls back to the same subject, and to nothing", () => {
    expect(suggestNext("basics", taught, {}, new Set())).toEqual({ slug: "apple", title: "apple", ideasBuiltOn: 0 });
    expect(suggestNext("poetry", taught, prereqs, new Set())).toBeNull();
  });
});
