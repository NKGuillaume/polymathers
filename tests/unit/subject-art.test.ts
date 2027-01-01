import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Plate } from "@/components/Plate";
import { PlateWall } from "@/components/PlateWall";
import { SubjectArt, SubjectBadge, subjectSlugs } from "@/components/SubjectArt";

const render = (subject: string, done = 0, total = 4) =>
  renderToStaticMarkup(createElement(Plate, { subject, slug: "system-design", done, total, showNewStrip: true }));

it("uses every subject illustration on cards, small badges and the sign-in wall", () => {
  const wall = renderToStaticMarkup(createElement(PlateWall));
  expect(subjectSlugs).toHaveLength(6);
  expect(wall.match(/<svg/g)).toHaveLength(subjectSlugs.length);
  for (const subject of subjectSlugs) {
    const colour = `var(--subject-${subject})`;
    expect(wall).toContain(renderToStaticMarkup(createElement(SubjectArt, { subject, compact: true })));
    expect(render(subject)).toContain(colour);
    expect(renderToStaticMarkup(createElement(SubjectBadge, { subject }))).toContain(colour);
  }
  expect(render("physics")).not.toEqual(render("mathematics"));
});

it("keeps progress on the tile and handles unpublished or unknown subjects", () => {
  expect(render("physics")).not.toContain("plate-ink");
  expect(render("physics", 3)).toContain("--left:25%");
  expect(render("physics", 3)).toContain("--was:50%");
  expect(render("physics", 5)).toContain("--left:0%");
  expect(render("physics", 1, 0)).not.toContain("plate-ink");
  expect(render("constructor")).not.toContain("subject-tile");
  expect(render("custom")).toContain("<svg");
});
