import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

const learn = () => localDb().schema("learn");
const userId = async (username: string) => (await learn().from("profiles").select("user_id").eq("username", username).single().throwOnError()).data!.user_id as string;
// learner data on fixture lessons would block publishing content/ again (orphan check), so leave none behind
const clearProgress = async (uid: string) => {
  await learn().from("lesson_progress").delete().eq("user_id", uid).throwOnError();
};

test("the fixture lesson reads: sections, locators, maths, safe markdown, footer, progress, axe", async ({ page }) => {
  test.setTimeout(60_000); // two axe passes over the lesson and its exercise boxes
  const bea = await userId("bea"); // pathways.spec owns ada's progress and runs in parallel
  await clearProgress(bea);
  try {
    await page.setViewportSize({ width: 1280, height: 800 });
    await signIn(page, "bea");
    await page.goto("/lesson/sums");

    await expect(page.getByRole("heading", { name: "Sums", level: 1 })).toBeVisible();
    const read = page.locator("#read");
    await expect(read.locator("section[data-section]").getByRole("heading", { level: 2 })).toHaveText([/What is a sequence/, /Adding terms/]);
    await expect(read.getByText("Ch 1 §1.1", { exact: true })).toBeVisible();
    await expect(read.getByText("Ch 1 §1.2", { exact: true })).toBeVisible();
    await expect(read.getByRole("button", { name: /^Ask/ })).toHaveCount(2);

    // KaTeX htmlAndMathml: MathML with the TeX annotation, display maths in a focusable scroll region
    await expect(read.locator('math annotation[encoding="application/x-tex"]').first()).toBeAttached();
    const eq = read.getByRole("region", { name: "Equation" });
    await expect(eq).toHaveCount(1);
    await expect(eq).toHaveAttribute("tabindex", "0");

    // markdown is a trust boundary: no raw HTML, only http(s) links
    await expect(read.getByRole("link", { name: "the original", exact: true })).toHaveAttribute("href", "https://example.org/open-algebra");
    await expect(read.locator('a[href^="javascript"]')).toHaveCount(0);
    await expect(read.locator("b")).toHaveCount(0);

    const footer = read.locator("footer"); // inside main, so not a contentinfo landmark
    await expect(footer).toContainText("Placeholder Open Algebra");
    await expect(footer).toContainText("Example Author");
    await expect(footer).toContainText("CC BY-SA");
    await expect(footer.getByRole("link", { name: /original/i })).toHaveAttribute("href", "https://example.org/open-algebra");

    for (const colorScheme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme });
      const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(violations).toEqual([]);
    }

    // reading the last section moves section_reached forward
    await read.getByRole("heading", { name: /Adding terms/ }).scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 2000);
    await expect
      .poll(async () => (await learn().from("lesson_progress").select("section_reached").eq("user_id", bea).maybeSingle().throwOnError()).data?.section_reached, { timeout: 10_000 })
      .toBe("adding");
    // and never back
    await page.reload();
    await page.waitForTimeout(1500);
    const row = (await learn().from("lesson_progress").select("section_reached").eq("user_id", bea).single().throwOnError()).data!;
    expect(row.section_reached).toBe("adding");
  } finally {
    await clearProgress(bea);
  }
});

test("at 390 the page never scrolls sideways and the top bar opens the section list", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "bea");
  await page.goto("/lesson/sums");
  await expect(page.getByRole("heading", { name: "Sums", level: 1 })).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
  expect(sw).toBeLessThanOrEqual(cw);
  await page.getByRole("button", { name: "Section 1 of 2" }).click();
  await expect(page.getByRole("dialog").getByRole("link", { name: /Adding terms/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await clearProgress(await userId("bea"));
});

test("at 1100 the section list opens from a Sections button", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 800 });
  await signIn(page, "bea");
  await page.goto("/lesson/sums");
  await expect(page.getByRole("navigation", { name: "Lesson sections" })).toBeHidden();
  await page.getByRole("button", { name: "Sections" }).click();
  const nav = page.getByRole("dialog").getByRole("navigation", { name: "Lesson sections" });
  await expect(nav.getByRole("link", { name: /What is a sequence/ })).toBeVisible();
  await nav.getByRole("link", { name: /Adding terms/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await clearProgress(await userId("bea"));
});

test("in dark mode a book figure (transparent, black ink) sits on the light surface", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await signIn(page, "bea");
  await page.goto("/lesson/sums");
  const ground = await page.locator("#read .reading").first().evaluate((r) => {
    const img = r.appendChild(document.createElement("img"));
    const s = getComputedStyle(img);
    return { bg: s.backgroundColor, pad: s.paddingTop };
  });
  expect(ground).toEqual({ bg: "rgb(247, 247, 245)", pad: "8px" });
  await clearProgress(await userId("bea"));
});

test("a draft lesson, another learner's pathway and an unknown slug are 404", async ({ page }) => {
  const db = learn();
  const bea = await userId("bea");
  const subject = (await db.from("subjects").select("id").eq("slug", "math").single().throwOnError()).data!;
  await db.from("pathways").delete().eq("slug", "e2e-private").throwOnError();
  const pw = (await db.from("pathways").insert({ slug: "e2e-private", title: "Private", subject_id: subject.id, owner_id: bea, kind: "user" }).select("id").single().throwOnError()).data!;
  try {
    await db.from("lessons").insert({
      slug: "e2e-private-lesson", pathway_id: pw.id, position: 1, title: "Private lesson", status: "published",
      sections: [{ key: "a", title: "A", locator: "x", markdown: "secret" }],
    }).throwOnError();
    await signIn(page, "bea");
    expect((await page.goto("/lesson/e2e-private-lesson"))?.status()).toBe(200); // the owner sees it
    await page.context().clearCookies();
    await signIn(page, "ada");
    expect((await page.goto("/lesson/e2e-private-lesson"))?.status()).toBe(404);
    expect((await page.goto("/lesson/how-do-we-measure-velocity"))?.status()).toBe(404); // drafted by global setup
    expect((await page.goto("/lesson/no-such-lesson"))?.status()).toBe(404);
  } finally {
    await db.from("lesson_progress").delete().eq("user_id", bea).throwOnError();
    await db.from("pathways").delete().eq("id", pw.id).throwOnError(); // cascades the lesson
  }
});
