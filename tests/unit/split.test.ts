import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { splitBook } from "@/lib/content/split";

const html = fs.readFileSync(path.resolve(__dirname, "../fixtures/book/sample.html"), "utf8");
const BASE = "https://activecalculus.org/single2e/";
const parts = splitBook(html, "section", BASE);
const all = parts.map((p) => p.markdown).join("\n");

describe("splitBook", () => {
  it("yields one part per book section", () => {
    expect(parts).toHaveLength(2);
    expect(parts.map((p) => p.title)).toEqual(["How do we measure velocity?", "The notion of limit"]);
  });

  it("gives each part a chapter and section locator", () => {
    for (const p of parts) expect(p.locator).toMatch(/^Ch \d+ §\d+\.\d+/);
    expect(parts.map((p) => p.locator)).toEqual(["Ch 1 §1.1", "Ch 1 §1.2"]);
  });

  it("turns section headings into ## Title {#key}, each with a locator", () => {
    expect(parts[0].markdown.match(/^## .*$/gm)).toEqual([
      "## Motivating Questions {#motivating-questions}",
      "## Introduction {#introduction}",
      "## Instantaneous Velocity {#instantaneous-velocity}",
      "## Summary {#summary}",
      "## Exercises {#exercises}",
    ]);
    expect(parts[0].markdown).toMatch(/^## Introduction \{#introduction\}\n<!-- locator: Ch 1 §1\.1\.1 -->$/m);
    expect(parts[0].markdown).toMatch(/^## Motivating Questions \{#motivating-questions\}\n<!-- locator: Ch 1 §1\.1 -->$/m);
    for (const p of parts) expect(p.markdown.startsWith("## ")).toBe(true); // no text before the first section
  });

  it("keeps a figure's alt, with an absolute image URL", () => {
    expect(parts[0].markdown).toContain(
      "![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Summary.svg)",
    );
  });

  it("leaves out the page's navigation and footer", () => {
    for (const s of ["Skip to main content", "Search Book", "Readability settings", "Print preview", "Feedback", "PreTeXt", "🔗"])
      expect(all).not.toContain(s);
    expect(all).not.toMatch(/\bPrev\b/);
  });

  it("keeps math as $…$ and $$…$$", () => {
    expect(all).toContain("$s(t) = 64 - 16(t-1)^2\\text{.}$");
    expect(all).toContain("$$\nAV_{[0.5,1]} = \\frac{s(1) - s(0.5)}{1-0.5}\\text{.}\n$$");
    expect(all).not.toMatch(/\\\(|\\\)|\\begin\{equation|\\amp/);
  });

  it("drops interactive exercises but keeps static ones", () => {
    expect(parts[0].markdown).toContain("_Interactive exercise omitted; see the original section._");
    expect(parts[0].markdown).toContain("A bungee jumper dives from a tower");
  });

  it("keeps a worked Example's solution but drops the answers to Activities and Exercises", () => {
    const md = parts[0].markdown;
    const example = md.indexOf("### Example 1.1.1.");
    const lead = md.indexOf("**Solution.**", example);
    expect(example).toBeGreaterThan(-1);
    expect(lead).toBeGreaterThan(example);
    expect(md.indexOf("We make the assumptions that", lead)).toBeGreaterThan(lead);

    // the rendered book shows no Activity or Exercise knowls (their answers are in its appendix), so this is synthetic PreTeXt markup
    const [p] = splitBook(
      `<section class="section"><h1><span class="codenumber">2.1</span> <span class="title">T</span></h1>
       <section class="subsection"><h2><span class="codenumber">2.1.1</span> <span class="title">Practice</span></h2>
       <article class="activity project-like"><h4 class="heading">Activity 2.1.1.</h4><div class="para">Find it.</div>
         <details class="hint"><summary>Hint</summary><div class="hint knowl__content">SECRET-HINT</div></details>
         <details class="answer"><summary>Answer</summary><div class="answer knowl__content">SECRET-ANSWER</div></details>
         <details class="solution solution-like"><summary>Solution</summary><div class="solution knowl__content">SECRET-SOLUTION</div></details>
       </article>
       <article class="exercise exercise-like"><h3 class="heading">1.</h3><div class="para">Do it.</div>
         <details class="solution solution-like"><summary>Solution</summary><div>SECRET-EXERCISE</div></details>
       </article></section></section>`,
      "section",
    );
    expect(p.markdown).toContain("Find it.");
    expect(p.markdown).toContain("Do it.");
    expect(p.markdown).not.toMatch(/SECRET|\*\*Solution\.\*\*/);
  });

  it("chapter shape merges the sections of a chapter, keeping keys unique", () => {
    const ch = splitBook(html, "chapter", BASE);
    expect(ch).toHaveLength(1);
    expect(ch[0].locator).toMatch(/^Ch 1\b/);
    const keys = ch[0].markdown.match(/\{#[a-z0-9-]+\}/g)!;
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("converts a table to a markdown table", () => {
    const [p] = splitBook(
      `<section class="section"><h1><span class="codenumber">2.3</span> <span class="title">T</span></h1>
       <section class="subsection"><h2><span class="codenumber">2.3.1</span> <span class="title">Data</span></h2>
       <table><tr><td><span class="process-math">\\(t\\)</span></td><td>1</td></tr><tr><td>a|b</td><td>2</td></tr></table>
       </section></section>`,
      "section",
    );
    expect(p.markdown).toContain("| $t$ | 1 |\n| --- | --- |\n| a\\|b | 2 |");
  });
});
