import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { TripExample } from "@/components/lesson/TripExample";
import { practicePrompt } from "@/lib/practice-prompt";

test("the worked example accounts for the partially filled last trip", () => {
  const example = renderToStaticMarkup(createElement(TripExample));
  expect(example).toContain("3 trips");
  expect(example).toContain("final trip carries 1 order.");
  expect(example.match(/aria-pressed="true"/g)).toHaveLength(1);
});

test("practice instructions match the task and preserve custom or updated prompts", () => {
  const trace = "Build the example in order. Start with the initial conditions, then make the change and find the result.";
  const repair = "Find the faulty line and replace it. Which change fixes the reasoning?";
  expect(practicePrompt("needs-and-numbers--trace", trace)).toContain("employees");
  expect(practicePrompt("dsa-06-linked-lists--repair", repair)).toContain("insertion");
  expect(practicePrompt("needs-and-numbers--trace", "A new question")).toBe("A new question");
  expect(practicePrompt("other--trace", trace)).toBe(trace);
  expect(practicePrompt("needs-and-numbers--trace--variant", trace)).toBe(trace);
});
