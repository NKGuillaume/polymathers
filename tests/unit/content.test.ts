import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadContent, ContentError } from "@/lib/content/load";

const FIX = path.resolve(__dirname, "../fixtures/content");
const LESSON = "math/series-basics/01-sums.md";
let tmp: string;

beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "content-"));
  fs.cpSync(FIX, tmp, { recursive: true });
});
afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

function edit(rel: string, fn: (s: string) => string) {
  const p = path.join(tmp, rel);
  fs.writeFileSync(p, fn(fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n")));
}
function problems(): string {
  try {
    loadContent(tmp);
  } catch (e) {
    expect(e).toBeInstanceOf(ContentError);
    return (e as Error).message;
  }
  throw new Error("expected loadContent to throw");
}

describe("executable front matter", () => {
  it("refuses ---js and never runs it", () => {
    (globalThis as Record<string, unknown>).__pwned = undefined;
    edit(LESSON, (s) => s.replace(/^---\n[\s\S]*?\n---\n/, '---js\nglobalThis.__pwned = 1; ({ title: "x" })\n---\n'));
    expect(problems()).toMatch(/executable front matter is not allowed/);
    expect((globalThis as Record<string, unknown>).__pwned).toBeUndefined();
  });
});

describe("loadContent", () => {
  it("loads the fixtures", () => {
    const t = loadContent(FIX);
    expect(t.lessons.map((l) => l.slug)).toEqual(["sums", "averages", "halve-it", "follow-the-arrow", "move-the-grid", "shadows-and-lines", "where-lines-cross", "what-connects", "a-crowd", "rows-and-luck"]);
    expect(t.lessons[0].sections.map((s) => s.key)).toEqual(["sequence", "adding"]);
    expect(t.lessons[0].sections[0].locator).toBe("Ch 1 §1.1");
    expect(t.lessons[0].exercises.map((e) => e.kind)).toEqual(["check", "check", "check", "check", "end_check", "end_check", "end_check", "end_check"]);
    expect(t.lessons[1].sections[0]).toMatchObject({
      concept: "series",
      markdown: "The mean is the sum divided by the count.",
      levels: { beginner: "Share the total out equally.", advanced: "The mean minimises the sum of squared deviations." },
    });
    expect(t.sources[0]).toMatchObject({ license: "cc-by-sa", ai_allowed: true });
    expect(t.pathways[0].source).toBe("openstax-placeholder");
  });

  it("names a case that belongs to no task of its lesson, or to a task on another idea", () => {
    edit(LESSON, (s) => s.replace("  - key: c2\n    concept: sequence\n", "  - key: c2\n    case_of: c3\n    concept: sequence\n"));
    expect(problems()).toMatch(/"c2" is a case of "c3", which must be a check of this lesson on the same idea/);
    edit(LESSON, (s) => s.replace("case_of: c3", "case_of: c1"));
    expect(() => loadContent(tmp)).not.toThrow();
  });

  it("names a figure or question that a lesson places wrongly", () => {
    const placed = "math/working-arrows/01-follow-the-arrow.md";
    const wrongs: [string, string, RegExp][] = [
      ["<!-- figure: 3 -->", "<!-- figure: 9 -->", /places figure 9, which is not there/],
      ["<!-- figure: 3 -->\n", "", /a figure is never shown: "Why does the order matter\?"/],
      ["<!-- task: mend -->", "<!-- task: land -->", /"land" is placed twice/],
      ["<!-- task: mend -->", "<!-- task: a1 -->", /places "a1", which is not a check of this lesson/],
      ["<!-- figure: 1 -->", "<!-- figure: 1 -->\n\n<!-- figure: 1 -->", /two guesses are called "first-guess"/],
      ["<!-- task: land -->", "<!-- task: Land -->", /has a marker that is not read/],
      ["<!-- figure: 2 -->", "<!-- figure: 2 --> ", /has a marker that is not read/],
      ["<!-- figure: 3 -->", "<!-- figure: 2 -->", /the guess "first-guess" is never answered/],
      ["<!-- short -->\n", "", /must be <!-- short -->/],
    ];
    for (const [from, to, why] of wrongs) {
      const whole = fs.readFileSync(path.join(FIX, placed), "utf8");
      fs.writeFileSync(path.join(tmp, placed), whole.replace(from, to));
      expect(problems(), to).toMatch(why);
    }
  });

  it("a concept taught in two pathways shows each pathway's own figure, or the other one's if it has none", () => {
    const lesson = "math/series-basics/02-averages.md";
    edit(lesson, (s) => s.replaceAll("series", "halving"));
    const seen = () => loadContent(tmp).lessons.flatMap((l) => l.sections.filter((s) => s.concept === "halving" && s.figures).map((s) => [l.pathway, s.figures![0].caption]));
    const shared = "Make the list longer. Which of the two bars hardly moves?";
    expect(seen()).toEqual([["series-basics", shared], ["worked-examples", shared]]);
    const figure = fs.readFileSync(path.join(tmp, "figures/worked-examples.yaml"), "utf8");
    fs.writeFileSync(path.join(tmp, "figures/series-basics.yaml"), figure.replace(shared, "Our own."));
    expect(seen()).toEqual([["series-basics", "Our own."], ["worked-examples", shared]]);
  });

  it("accepts a tree with only sources", () => {
    fs.rmSync(path.join(tmp, "math"), { recursive: true });
    fs.rmSync(path.join(tmp, "figures"), { recursive: true });
    const t = loadContent(tmp);
    expect(t.subjects).toEqual([]);
    expect(t.sources).toHaveLength(1);
  });

  it("names a question that is retired and still in its lesson", () => {
    edit(LESSON, (s) => s.replace("exercises:\n", "retired: [old-one]\nexercises:\n"));
    expect(loadContent(tmp).lessons[0].retired).toEqual(["old-one"]);
    edit(LESSON, (s) => s.replace("retired: [old-one]", "retired: [c1]"));
    expect(problems()).toMatch(/"c1" is retired and still in the lesson/);
  });

  it("rejects a disallowed license", () => {
    edit("sources/openstax-placeholder.yaml", (s) => s.replace("cc-by-sa", "cc-by-nd"));
    expect(problems()).toContain("sources/openstax-placeholder.yaml");
  });

  it("rejects an image with no alt text, with a line", () => {
    edit(LESSON, (s) => s.replace("Each term adds", "![](fig.png)\n\nEach term adds"));
    expect(problems()).toMatch(/math\/series-basics\/01-sums\.md:\d+.*alt/);
  });

  it("rejects a section with no locator", () => {
    edit(LESSON, (s) => s.replace("<!-- locator: Ch 1 §1.2 -->\n", ""));
    expect(problems()).toMatch(/01-sums\.md:\d+.*locator/);
  });

  it("rejects rubric weights that sum to 0.9", () => {
    edit(LESSON, (s) => s.replace("weight: 0.7", "weight: 0.6"));
    expect(problems()).toMatch(/01-sums\.md.*weights/);
  });

  it("rejects an unknown exercise concept", () => {
    edit(LESSON, (s) => s.replace("concept: sequence\n    kind: check", "concept: nope\n    kind: check"));
    expect(problems()).toMatch(/01-sums\.md.*nope/);
  });

  it("rejects a link to a pathway that does not exist", () => {
    edit(LESSON, (s) => s.replace("Each term adds", "[Next](/pathways/worked-examples)\n\nEach term adds"));
    expect(() => loadContent(tmp)).not.toThrow();
    edit(LESSON, (s) => s.replace("/pathways/worked-examples", "/pathways/nope"));
    expect(problems()).toMatch(/01-sums\.md.*unknown pathway "nope"/);
  });

  it("rejects a duplicate lesson slug", () => {
    edit("math/series-basics/02-averages.md", (s) => s.replace("slug: averages", "slug: sums"));
    expect(problems()).toMatch(/02-averages\.md.*duplicate lesson slug/);
  });

  it("rejects a lesson with no end_check", () => {
    edit("math/series-basics/02-averages.md", (s) => s.replace("kind: end_check", "kind: check"));
    expect(problems()).toMatch(/02-averages\.md.*end_check/);
  });

  const checkpointOn = (title: string, prompt: string) => {
    edit(LESSON, (s) => s.replace("exercises:\n", `exercises:\n  - { key: money, concept: series, kind: end_check, dimension: application, format: numeric, prompt: "Ana saves 3 coins on Monday and 4 on Friday. How many coins has Ana saved?", answer: 7, tolerance: 0, reference_answer: "3 + 4 = 7.", difficulty: 1 }\n`));
    edit("math/series-basics/02-averages.md", (s) => s.replace("title: Averages", `title: "${title}"`).replace("Find the mean of 2, 4 and 6.", prompt));
  };

  it("rejects a checkpoint that asks a lesson's question with new numbers", () => {
    checkpointOn("Checkpoint: averages", "Ben saves 12 coins on Tuesday and 9 on Sunday. How many coins has Ben saved?");
    expect(problems()).toMatch(/02-averages\.md.*"e1" is too close to "sums--money"/);
  });

  it("allows the same in an ordinary lesson, and a new problem in a checkpoint", () => {
    checkpointOn("Averages", "Ben saves 12 coins on Tuesday and 9 on Sunday. How many coins has Ben saved?");
    expect(() => loadContent(tmp)).not.toThrow();
    edit("math/series-basics/02-averages.md", (s) => s.replace("title: \"Averages\"", "title: \"Checkpoint: averages\"").replace(/prompt: Ben saves.*/, "prompt: A lift carries 8 people, weighing 560 kilos in all. What does one of them weigh on average?"));
    expect(() => loadContent(tmp)).not.toThrow();
  });

  it("rejects a checkpoint with no question of its own on one of its ideas", () => {
    edit("math/series-basics/02-averages.md", (s) => s.replace("title: Averages", "title: \"Checkpoint: averages\"").replace("concepts: [series]", "concepts: [series, sequence]"));
    expect(problems()).toMatch(/02-averages\.md.*none is about "sequence"/);
  });

  it("rejects a checkpoint on an idea that no earlier lesson asks about, and a title that hides that it is one", () => {
    edit(LESSON, (s) => s.replace("title: Sums", 'title: "Checkpoint: sums"').replace(/^title: (?!"Checkpoint).*$/m, 'title: "Checkpoint: sums"'));
    expect(problems()).toMatch(/01-sums\.md.*no lesson of it asks about "s/);
    edit(LESSON, (s) => s.replace('"Checkpoint: sums"', "Unit checkpoint"));
    expect(problems()).toMatch(/01-sums\.md.*title starts with "Checkpoint:"/);
  });

  it("rejects duplicate section keys", () => {
    edit(LESSON, (s) => s.replace("{#adding}", "{#sequence}"));
    expect(problems()).toMatch(/01-sums\.md:\d+.*duplicate section key/);
  });

  it("collects every problem, one per line", () => {
    edit("sources/openstax-placeholder.yaml", (s) => s.replace("cc-by-sa", "cc-by-nd"));
    edit(LESSON, (s) => s.replace("<!-- locator: Ch 1 §1.2 -->\n", ""));
    edit("math/series-basics/02-averages.md", (s) => s.replace("kind: end_check", "kind: check"));
    expect(problems().split("\n").filter((l) => l.startsWith("math/") || l.startsWith("sources/"))).toHaveLength(3);
  });

  it("names the real file for duplicate concept and pathway slugs", () => {
    edit("math/series-basics/concepts.yaml", (s) => s.replace("slug: series", "slug: sequence"));
    expect(problems()).toContain('math/series-basics/concepts.yaml: duplicate concept slug "sequence"');
    fs.cpSync(path.join(tmp, "math/series-basics"), path.join(tmp, "math/copy"), { recursive: true });
    expect(problems()).toMatch(/^math\/series-basics\/pathway\.yaml: duplicate pathway slug/m);
  });

  it("lets a second pathway teach an idea that another one defines, and defines it once", () => {
    edit("math/worked-examples/01-halve-it.md", (s) => s.replace("concepts: [halving, binary-search]", "concepts: [sequence, halving, binary-search]"));
    const tree = loadContent(tmp);
    expect(tree.lessons.filter((lesson) => lesson.concepts.includes("sequence")).map((lesson) => lesson.pathway).sort()).toEqual(["series-basics", "worked-examples"]);
    expect(tree.concepts.filter((concept) => concept.slug === "sequence")).toHaveLength(1);
  });

  it("rejects one list of ideas for a whole subject, which two pathway branches would both change", () => {
    fs.writeFileSync(path.join(tmp, "math/concepts.yaml"), "[]");
    expect(problems()).toContain("math/concepts.yaml: ideas belong in the concepts.yaml of the pathway that teaches them first");
  });

  it("rejects a related concept that is unknown, itself, or already linked", () => {
    const file = "math/series-basics/concepts.yaml";
    const start = fs.readFileSync(path.join(tmp, file), "utf8");
    const relate = (to: string) => edit(file, () => start.replace("slug: series\n", `slug: series\n  related: [${to}]\n`));
    relate("halving");
    expect(loadContent(tmp).concepts.find((c) => c.slug === "series")!.related).toEqual(["halving"]);
    relate("nowhere");
    expect(problems()).toContain('concept "series" has unknown related concept "nowhere"');
    relate("series");
    expect(problems()).toContain('concept "series" is related to itself');
    relate("sequence");
    expect(problems()).toContain('concept "series" is already linked to "sequence"');
    relate("halving, halving");
    expect(problems()).toContain('concept "series" is already linked to "halving"');
  });

  const CONCEPTS = "math/series-basics/concepts.yaml";
  const LATER_CONCEPTS = "math/worked-examples/concepts.yaml";
  it.each([
    ["an idea listed twice in a lesson, which stops a publish halfway", LESSON, "concepts: [sequence, series]", "concepts: [sequence, series, series]", 'concepts: "series" is listed twice'],
    ["a prerequisite listed twice, which stops a publish halfway", LATER_CONCEPTS, "prereqs: [halving]", "prereqs: [halving, halving]", 'prereqs: "halving" is listed twice'],
    ["an idea that needs itself", CONCEPTS, "prereqs: []", "prereqs: [sequence]", "ideas need each other in a loop: sequence > sequence"],
    ["ideas that need each other", CONCEPTS, "prereqs: []", "prereqs: [series]", "ideas need each other in a loop: sequence > series > sequence"],
    ["a lesson that teaches no idea, so its checkpoint can't start", LESSON, "concepts: [sequence, series]", "concepts: []", "concepts: "],
    ["a character the database can't store", LESSON, "title: Sums", 'title: "Su\\0ms"', "a character that can't be saved"],
    ["half of an emoji", LESSON, "title: Sums", 'title: "Su\\uD83Dms"', "a character that can't be saved"],
    ["a blank title", LESSON, "title: Sums", 'title: "  "', "title: must not be blank"],
    ["a blank question", LESSON, "prompt: Say what a sequence is.", 'prompt: "  "', "prompt: must not be blank"],
    ["a misspelled field, whose wrong pieces would vanish", LESSON, "decoys: [sum]", "decoy: [sum]", 'Unrecognized key: "decoy"'],
    ["a character the database can't store in the name of a group", LESSON, "groups: { Sequence:", 'groups: { "Sequence\\0":', "a character that can't be saved"],
    ["a blank piece", LESSON, "decoys: [sum]", 'decoys: ["  "]', "must not be blank"],
    ["a section with no title", LESSON, "## Adding terms", "## ", "section heading must look like"],
    ["an answer so small that 0 would count as right", LESSON, "answer: 12", "answer: 0.000000000001", "too small"],
  ])("rejects %s", (_, file, before, after, problem) => {
    edit(file, (text) => {
      expect(text).toContain(before);
      return text.replace(before, () => after);
    });
    expect(problems()).toContain(problem);
  });

  it("rejects a section with nothing in it", () => {
    edit(LESSON, (text) => `${text}\n## Nothing here {#nothing}\n<!-- locator: Ch 1 -->\n`);
    expect(problems()).toContain('section "nothing" is empty');
    edit(LESSON, (text) => `${text}<!-- to do: write this -->\n`);
    expect(problems()).toContain('section "nothing" is empty');
  });

  it("accepts a section that shows only its picture", () => {
    const pictured = "math/worked-examples/01-halve-it.md";
    edit(pictured, (text) => `${text}\n## Look {#look}\n<!-- locator: Ch 1 -->\n<!-- concept: halving -->\n<!-- short -->\n`);
    expect(loadContent(tmp).lessons.find((lesson) => lesson.file === pictured)!.sections.at(-1)).toMatchObject({ key: "look", markdown: "", figures: [{}] });
  });

  it("rejects a lesson with only short sections, whose full version would crash", () => {
    edit("math/series-basics/02-averages.md", (text) => text.replace(/<!-- concept: series -->[\s\S]*$/, "<!-- short -->\n\nShare the total out equally.\n"));
    expect(problems()).toContain("every section is short");
  });

  it("checks a pathway source by slug, not filename", () => {
    fs.renameSync(path.join(tmp, "sources/openstax-placeholder.yaml"), path.join(tmp, "sources/other.yaml"));
    expect(loadContent(tmp).sources[0].slug).toBe("openstax-placeholder");
    edit("math/series-basics/pathway.yaml", (s) => s.replace("openstax-placeholder", "other"));
    expect(problems()).toMatch(/pathway\.yaml.*unknown source/);
  });

  it("keeps validating children of an invalid subject/pathway", () => {
    edit("math/subject.yaml", () => "slug: Bad Slug\n");
    edit("math/series-basics/pathway.yaml", (s) => s.replace("source: openstax-placeholder", "source: 5"));
    edit(LESSON, (s) => s.replace("<!-- locator: Ch 1 §1.2 -->\n", ""));
    const m = problems();
    expect(m).toMatch(/math\/subject\.yaml/);
    expect(m).toMatch(/math\/series-basics\/pathway\.yaml/);
    expect(m).toMatch(/01-sums\.md:\d+.*locator/);
  });

  it("rejects directories that are not pathways or subjects", () => {
    fs.mkdirSync(path.join(tmp, "math/images"));
    fs.mkdirSync(path.join(tmp, "stray"));
    const m = problems();
    expect(m).toContain("math/images: not a pathway (no pathway.yaml) and not a unit of one (no unit.yaml)");
    expect(m).toContain("stray: not a subject (no subject.yaml)");
  });

  it("orders lessons numerically and rejects duplicate numbers", () => {
    const d = path.join(tmp, "math/series-basics");
    fs.renameSync(path.join(d, "01-sums.md"), path.join(d, "10-sums.md"));
    fs.renameSync(path.join(d, "02-averages.md"), path.join(d, "2-averages.md"));
    expect(loadContent(tmp).lessons.map((l) => l.slug)).toEqual(["averages", "sums", "halve-it", "follow-the-arrow", "move-the-grid", "shadows-and-lines", "where-lines-cross", "what-connects", "a-crowd", "rows-and-luck"]);
    fs.renameSync(path.join(d, "2-averages.md"), path.join(d, "010-averages.md"));
    expect(problems()).toMatch(/duplicate lesson number 10/);
  });

  const makeUnit = (folder: string, unit: number, pathway = "series-basics") => {
    fs.rmSync(path.join(tmp, "math", folder, "pathway.yaml"), { force: true });
    fs.writeFileSync(path.join(tmp, "math", folder, "unit.yaml"), `pathway: ${pathway}\nunit: ${unit}\n`);
  };

  it("puts the lessons of a pathway's units after its own, in unit order, with their own figures", () => {
    const figuresBefore = loadContent(tmp).lessons.map((l) => [l.slug, l.sections.map((s) => s.figures)]);
    makeUnit("worked-examples", 3);
    makeUnit("working-arrows", 2);
    const { pathways, lessons } = loadContent(tmp);
    expect(pathways.map((p) => p.slug)).toEqual(["series-basics"]);
    const taught = lessons.map((l) => [l.pathway, l.position, l.slug]);
    expect(taught).toEqual(["sums", "averages", "follow-the-arrow", "move-the-grid", "shadows-and-lines", "where-lines-cross", "what-connects", "a-crowd", "rows-and-luck", "halve-it"].map((lesson, i) => ["series-basics", i + 1, lesson]));
    expect(new Map(lessons.map((l) => [l.slug, l.sections.map((s) => s.figures)]))).toEqual(new Map(figuresBefore as [string, unknown[]][]));
  });

  it("lets a checkpoint ask only about its own unit, and about every lesson of it", () => {
    const averages = "math/series-basics/02-averages.md";
    const newProblem = (text: string) => text.replace("Find the mean of 2, 4 and 6.", "A lift carries 8 people, weighing 560 kilos in all. What does one of them weigh?");
    edit(averages, (text) => newProblem(text).replace("title: Averages", 'title: "Checkpoint: averages"'));
    makeUnit("working-arrows", 2);
    expect(() => loadContent(tmp)).not.toThrow();
    const late = fs.readFileSync(path.join(tmp, averages), "utf8").replace("slug: averages", "slug: late").replace("weighing 560 kilos in all", "and each one brings the same bag");
    fs.writeFileSync(path.join(tmp, "math/working-arrows/03-late.md"), late);
    expect(problems()).toMatch(/03-late\.md.*no lesson of it asks about "series"/);
    expect(problems()).toMatch(/03-late\.md.*none of its questions is about "follow-the-arrow"/);
    expect(problems()).not.toMatch(/none of its questions is about "sums"/);
  });

  it("names a unit that was put inside its pathway's folder", () => {
    fs.mkdirSync(path.join(tmp, "math/series-basics/inside"));
    fs.writeFileSync(path.join(tmp, "math/series-basics/inside/unit.yaml"), "pathway: series-basics\nunit: 2\n");
    expect(problems()).toContain("math/series-basics/inside: a unit's folder stands beside its pathway's folder, not inside it");
  });

  it("names a unit without lessons", () => {
    fs.mkdirSync(path.join(tmp, "math/empty"));
    fs.writeFileSync(path.join(tmp, "math/empty/unit.yaml"), "pathway: series-basics\nunit: 2\n");
    expect(problems()).toContain("math/empty/unit.yaml: a unit needs at least one lesson");
  });

  it("names a unit without its pathway, two units with one number, and a folder that is both", () => {
    makeUnit("working-arrows", 2, "nowhere");
    expect(problems()).toContain('math/working-arrows/unit.yaml: "nowhere" is not a pathway of this subject');
    makeUnit("working-arrows", 2);
    makeUnit("worked-examples", 2);
    expect(problems()).toContain('"series-basics" has two units 2');
    makeUnit("worked-examples", 1);
    expect(problems()).toMatch(/worked-examples\/unit.yaml: unit: /);
    makeUnit("worked-examples", 3);
    fs.copyFileSync(path.join(tmp, "math/series-basics/pathway.yaml"), path.join(tmp, "math/worked-examples/pathway.yaml"));
    expect(problems()).toContain("math/worked-examples/unit.yaml: a folder is a pathway or a unit of one, not both");
  });
});
