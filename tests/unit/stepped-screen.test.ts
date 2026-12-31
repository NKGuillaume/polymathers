import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Plane } from "@/components/lesson/Plane";
import { Stepped, type SteppedView } from "@/components/assess/Stepped";
import { PlaneSchema } from "@/lib/content/plane";

vi.mock("next/navigation", () => ({ usePathname: () => "/lesson/any" }));
vi.mock("@/app/(app)/step-actions", () => ({}));

const plane = (extra: object) => PlaneSchema.parse({ x: [-1, 5], y: [-1, 5], ...extra });
const wordsIn = (html: string) => [...html.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(([, inside]) => inside.replace(/<[^>]+>/g, ""));
const drawn = (props: Partial<Parameters<typeof Plane>[0]> & { plane: ReturnType<typeof plane> }) => renderToStaticMarkup(createElement(Plane, { help: 2, alt: "a", ...props }));

describe("a grid", () => {
  it("keeps the name of an arrow that is not one of the options", () => {
    const html = drawn({ plane: plane({ arrows: [{ at: [1, 2], t: "A" }, { at: [3, 1], t: "now" }] }), choose: { names: ["A"], chosen: "", onChoose: () => {} } });
    expect(wordsIn(html).filter((word) => ["A", "now"].includes(word)).toSorted()).toEqual(["A", "now"]);
  });

  it("writes one name for two arrows with the same tip", () => {
    expect(wordsIn(drawn({ plane: plane({ arrows: [{ at: [1, 2], t: "Maya" }, { at: [1, 2], t: "film" }] }) }))).toContain("Maya, film");
  });

  it("writes one number in a corner that both axes share", () => {
    expect(wordsIn(drawn({ plane: PlaneSchema.parse({ x: [-4, 4], y: [-4, 4] }) })).filter((word) => word === "\u22124")).toHaveLength(1);
  });

  it("draws a line and says which spots it holds", () => {
    const lines = [{ x: 2, y: 1, is: 5, t: "film" }];
    const view: SteppedView = { plane: plane({ lines }), confidence: false, solved: [], parts: [{ kind: "place", ask: "Where?", start: [0, 0], t: "you" }] as unknown as SteppedView["parts"] };
    const html = renderToStaticMarkup(createElement(Stepped, { question: { slug: "s", prompt: "p" }, view, submit: async () => ({ status: "moved" as const }), onNext: () => {}, nextLabel: () => "" }));
    expect(html).toContain("film holds every spot where 2 × across + 1 × up = 5");
    expect(wordsIn(html)).toContain("film");
  });

  it("describes an arrow without a name in words", () => {
    const view: SteppedView = { plane: plane({ arrows: [{ at: [2, 1], tone: "quiet" }] }), confidence: false, solved: [], parts: [{ kind: "place", ask: "Where?", start: [0, 0], t: "you" }] as unknown as SteppedView["parts"] };
    const html = renderToStaticMarkup(createElement(Stepped, { question: { slug: "s", prompt: "p" }, view, submit: async () => ({ status: "moved" as const }), onNext: () => {}, nextLabel: () => "" }));
    expect(html).toContain("An arrow ends 2 across, 1 up");
  });

  it("lets a learner say they don't know before they say how sure they are", () => {
    const view: SteppedView = { confidence: true, solved: [], parts: [{ kind: "number", ask: "How many?" }] as unknown as SteppedView["parts"] };
    const html = renderToStaticMarkup(createElement(Stepped, { question: { slug: "s", prompt: "p" }, view, submit: async () => ({ status: "moved" as const }), onNext: () => {}, nextLabel: () => "", asksConfidence: true }));
    const isLocked = (label: string) => new RegExp(`<button(?:(?!<button)[\\s\\S])*aria-disabled="true"[^>]*>${label}<`).test(html);
    expect([html.includes("How sure are you?"), isLocked("I don&#x27;t know yet"), isLocked("Check")]).toEqual([true, false, true]);
  });
});
