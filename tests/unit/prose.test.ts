import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Inline, Prose } from "@/components/lesson/Prose";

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

describe("Inline maths", () => {
  const inline = (markdown: string) => renderToStaticMarkup(createElement(Inline, { markdown }));
  it("draws the signs that are pictures, such as roots and wide arrows", () => {
    for (const formula of ["$\\sqrt{x - 5}$", "$\\sqrt[3]{8}$", "$\\overrightarrow{AB}$"]) expect(inline(formula), formula).toMatch(/<svg[^>]*>.*<path d="M/);
  });
  it("still lets no picture or link through", () => {
    const html = inline("![pic](https://example.org/a.png) [this](https://example.org) <svg><path d='M0'/></svg>");
    expect(html).not.toMatch(/<(img|a|svg)/);
  });
});

describe("Prose links", () => {
  const terms = { known: { name: "Known", definition: "What it is.", href: "/lesson/x", lesson: "X" }, bare: { name: "Bare", definition: null } };
  const linked = (markdown: string) => renderToStaticMarkup(createElement(Prose, { markdown, terms }));
  it("turns a known idea into a term with its definition", () => {
    const html = linked("[this](concept:known)");
    expect(html).toContain('role="button"');
    expect(html).toContain("What it is.");
    expect(html).toContain('href="/lesson/x"');
    expect(html).not.toContain("concept:");
  });
  it("shows plain text without data for the idea", () => {
    for (const slug of ["unknown", "bare", "constructor", "Known", "known/../x"]) expect(linked(`[this](concept:${slug})`), slug).toBe('<div class="reading "><p>this</p></div>');
    expect(render("[this](concept:known)")).toBe('<div class="reading "><p>this</p></div>');
  });
  it("links to a pathway inside the app, and to nothing else there", () => {
    expect(linked("[this](/pathways/code-patterns)")).toContain('href="/pathways/code-patterns"');
    for (const url of ["/pathways/", "/pathways/../you", "/pathways/a?x=1", "//pathways/a"]) expect(linked(`[this](${url})`), url).not.toContain("href");
  });
  it("lets no other scheme through", () => {
    for (const url of ["javascript:alert(1)", "data:text/html,x", "concepts:known", "/today", "//evil.org"]) expect(linked(`[this](${url})`), url).not.toContain("href");
    expect(linked("![pic](concept:known)")).not.toContain("concept:");
    expect(linked("[this](https://example.org)")).toContain('href="https://example.org"');
  });
});
