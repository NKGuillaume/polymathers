import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Prose } from "@/components/lesson/Reading";

const render = (markdown: string) => renderToStaticMarkup(createElement(Prose, { markdown }));

describe("Prose KaTeX options", () => {
  it("renders a TeX error in the text colour, never red", () => {
    const html = render("$\\badmacro{x}$");
    expect(html).toContain("\\badmacro");
    expect(html).not.toMatch(/#cc0000/i);
  });
  it("caps sizes at 20em", () => {
    expect(render("$\\rule{500em}{1em}$")).toContain("border-right-width:20em");
  });
});
