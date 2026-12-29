import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const PRIVATE_PATHWAY = "e2e-private-title";
const PRIVATE_LESSON = "e2e-private-title-lesson";
const PRIVATE_TITLE = "Only bea may read this name";

const signIn = async (page: Page, identifier: string) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
};

test("the tab never names another learner's private lesson or pathway", async ({ page }) => {
  const bea = await userId("bea");
  const db = learn();
  const subject = (await db.from("subjects").select("id").eq("slug", "math").single().throwOnError()).data!;
  await db.from("pathways").delete().eq("slug", PRIVATE_PATHWAY).throwOnError();
  const pathway = (await db.from("pathways").insert({ slug: PRIVATE_PATHWAY, title: PRIVATE_TITLE, subject_id: subject.id, owner_id: bea, kind: "user" }).select("id").single().throwOnError()).data!;
  try {
    await db.from("lessons").insert({
      slug: PRIVATE_LESSON, pathway_id: pathway.id, position: 1, title: PRIVATE_TITLE, status: "published",
      sections: [{ key: "a", title: "A", locator: "x", markdown: "text" }],
    }).throwOnError();
    const screens = [`/lesson/${PRIVATE_LESSON}`, `/lesson/${PRIVATE_LESSON}/read`, `/lesson/${PRIVATE_LESSON}/recall`, `/pathways/${PRIVATE_PATHWAY}`];
    await signIn(page, "bea");
    await page.goto(screens[0]);
    await expect(page).toHaveTitle(`${PRIVATE_TITLE} · Polymathers`);
    await page.context().clearCookies();
    await signIn(page, "ada");
    for (const screen of screens) expect(await (await page.goto(screen))!.text(), screen).not.toContain(PRIVATE_TITLE);
  } finally {
    await cleanupLearner(bea);
    await db.from("pathways").delete().eq("id", pathway.id).throwOnError();
  }
});
