import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, expect, it } from "vitest";
import { unfinished } from "@/lib/assess/unfinished";
import { loadContent } from "@/lib/content/load";

const folders: string[] = [];
afterEach(() => folders.splice(0).forEach((folder) => fs.rmSync(folder, { recursive: true })));

it("offers to finish a review or a checkpoint, but not the checkpoint of a lesson that was taken away", () => {
  const review = { lesson_id: null, lesson: null, finished_at: null };
  const checkpoint = { lesson_id: "a", lesson: { slug: "sums" }, finished_at: null };
  const takenAway = { lesson_id: "b", lesson: null, finished_at: null };
  expect(unfinished([takenAway])).toBeUndefined();
  expect(unfinished([{ ...review, finished_at: "2026-12-29" }, takenAway, checkpoint])).toBe(checkpoint);
  expect(unfinished([takenAway, review])).toBe(review);
});

it("refuses content that links to a lesson that is not there", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "content-"));
  folders.push(root);
  fs.cpSync(path.resolve(__dirname, "../fixtures/content"), path.join(root, "content"), { recursive: true });
  const lesson = path.join(root, "content/math/series-basics/01-sums.md");
  const original = fs.readFileSync(lesson, "utf8");
  fs.writeFileSync(lesson, `${original.trimEnd()}\n\nRead [this first](/lesson/a-removed-lesson).\n`);
  expect(() => loadContent(path.join(root, "content"))).toThrow('links to unknown lesson "a-removed-lesson"');
});
