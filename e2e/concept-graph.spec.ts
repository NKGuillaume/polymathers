import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

test.use({ actionTimeout: 15_000 });

test("concept graph: pick from the list or the drawing, keep it while the view changes, and filter", async ({ page }) => {
  const uid = await userId("ada");
  await cleanupLearner(uid);
  const db = learn();
  const taught = (await db.from("lesson_concepts").select("concept_id, concepts!inner(slug, name), lessons!inner(status, pathways!inner(id, slug))").eq("lessons.status", "published").throwOnError()).data! as unknown as
    { concept_id: string; concepts: { slug: string; name: string }; lessons: { pathways: { id: string; slug: string } } }[];
  const one = taught[0];
  await db.from("enrollments").insert({ user_id: uid, pathway_id: one.lessons.pathways.id }).throwOnError();
  await db.from("concept_state").insert({ user_id: uid, concept_id: one.concept_id, mastery: 0.4, evidence_count: 2, due: new Date(Date.now() - 86_400_000).toISOString() }).throwOnError();
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("ada");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");

  await page.goto(`/pathways/${one.lessons.pathways.slug}`);
  await page.getByRole("link", { name: "See its concept graph" }).click();
  await expect(page.getByLabel("One pathway")).toHaveValue(one.lessons.pathways.slug);
  await page.getByLabel("Find a concept").fill(one.concepts.name);
  await page.getByRole("button", { name: `${one.concepts.name} Due for review` }).click();
  const title = page.getByRole("heading", { level: 2, name: one.concepts.name, exact: true });
  await expect(title).toBeFocused();
  await expect(page.getByRole("link", { name: "Review now" })).toBeVisible();

  await page.getByRole("button", { name: "All concepts" }).click();
  await expect(title).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/concepts\\?at=${one.concepts.slug}$`));
  await page.reload();
  await expect(title).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);

  await page.getByRole("button", { name: "Back to the list" }).click();
  await expect(page.getByLabel("Find a concept")).toBeFocused();
  await page.getByLabel("Show", { exact: true }).selectOption("weak");
  await expect(page.getByRole("heading", { name: "1 concept", exact: true })).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`/concepts?at=${one.concepts.slug}`);
  await expect(title).toBeVisible();
  await expect.poll(() => page.locator("canvas").evaluate((c: HTMLCanvasElement) => c.width)).not.toBe(300);
  const box = (await page.locator("canvas").boundingBox())!;
  await page.mouse.click(box.x + box.width - 20, box.y + 20);
  await expect(title).toBeHidden();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(title).toBeVisible();

  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 90, y + 60, { steps: 4 });
  await page.mouse.up();
  await page.mouse.click(box.x + box.width - 20, box.y + 20);
  await expect(title).toBeHidden();
  await page.mouse.click(x + 90, y + 60);
  await expect(title).toBeVisible();
  await cleanupLearner(uid);
});

test("a related concept is listed on both sides, opens on click, and its lines can be hidden", async ({ page }) => {
  const db = learn();
  const { data } = await db.from("concepts").select("id, slug, name").in("slug", ["series", "halving"]).order("id").throwOnError();
  const [a, b] = data!;
  await db.from("concept_links").upsert({ concept_id: a.id, related_id: b.id }).throwOnError();
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("jon");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");

  const related = page.getByRole("heading", { name: "Related to", exact: true });
  await page.goto(`/concepts?at=${a.slug}`);
  await expect(related).toBeVisible();
  await page.getByRole("button", { name: `New: ${b.name}`, exact: true }).click();
  await expect(page.getByRole("heading", { level: 2, name: b.name, exact: true })).toBeFocused();
  await expect(related).toBeVisible();
  await expect(page.getByRole("button", { name: `New: ${a.name}`, exact: true })).toBeVisible();

  const links = page.getByText(/links? between the/);
  await page.getByRole("button", { name: "Back to the list" }).click();
  const all = await links.innerText();
  await page.getByRole("checkbox", { name: "Related", exact: true }).uncheck();
  await expect(links).not.toHaveText(all);
  await db.from("concept_links").delete().eq("concept_id", a.id).eq("related_id", b.id).throwOnError();
});

test("one pathway loads only its own ideas, and the rest arrives when asked for, even after a failure", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("jon");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");

  const { data } = await learn().from("concepts").select("slug, name").in("slug", ["series", "binary-search"]).throwOnError();
  const [inside, outside] = ["series", "binary-search"].map((slug) => data!.find((c) => c.slug === slug)!);
  const sent = await (await page.goto("/concepts?view=series-basics"))!.text();
  expect(sent).toContain(inside.name);
  expect(sent).not.toContain(outside.name);

  await page.route("**/concepts?*", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
  await page.route("**/concepts", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
  await page.getByRole("button", { name: "All concepts" }).click();
  await expect(page.getByText("The rest of the graph didn't load.")).toBeVisible();
  await expect(page.getByRole("button", { name: `${inside.name} New` })).toBeVisible();
  await page.getByRole("combobox", { name: "One pathway" }).selectOption("series-basics");
  await expect(page.getByText("The rest of the graph didn't load.")).toBeHidden();
  await page.getByRole("button", { name: "All concepts" }).click();
  await expect(page.getByText("The rest of the graph didn't load.")).toBeVisible();
  await page.unrouteAll();
  await page.getByRole("button", { name: "Try again" }).click();
  await page.getByRole("button", { name: `${outside.name} New` }).click();
  await expect(page.getByRole("link", { name: "Learn it" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Taught in", exact: true })).toBeVisible();
});

test("an idea still opens when a pathway that teaches it was published after the page loaded", async ({ page }) => {
  const NEW_PATHWAY = "e2e-just-published";
  const db = learn();
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("jon");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
  await db.from("pathways").delete().eq("slug", NEW_PATHWAY).throwOnError();
  await page.goto("/concepts");
  const { data: series } = await db.from("concepts").select("id, name").eq("slug", "series").single().throwOnError();
  const { data: subject } = await db.from("subjects").select("id").eq("slug", "math").single().throwOnError();
  const { data: pathway } = await db.from("pathways").insert({ slug: NEW_PATHWAY, title: "Just published", subject_id: subject!.id, kind: "curated" }).select("id").single().throwOnError();
  try {
    const { data: lesson } = await db.from("lessons").insert({ slug: `${NEW_PATHWAY}-lesson`, pathway_id: pathway!.id, position: 9, title: "Brand new lesson", status: "published", sections: [] }).select("id").single().throwOnError();
    await db.from("lesson_concepts").insert({ lesson_id: lesson!.id, concept_id: series!.id }).throwOnError();
    await page.getByRole("button", { name: new RegExp(`^${series!.name} `) }).click();
    await expect(page.getByRole("link", { name: "Brand new lesson" })).toBeVisible();
  } finally {
    await db.from("pathways").delete().eq("id", pathway!.id).throwOnError();
  }
});

test("on a tablet the graph's buttons wrap instead of pushing the page sideways", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("jon");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
  for (const width of [640, 768, 844, 1023]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/concepts");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px`).toBeLessThanOrEqual(0);
  }
});
