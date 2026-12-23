import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { learn, userId } from "./learner";

test("the Awaken switch shows what Awaken will see, and can be turned off and on again", async ({ page }) => {
  const gus = await userId("gus");
  const clean = () => learn().from("awaken_links").delete().eq("user_id", gus).throwOnError();
  await clean();
  try {
    await page.goto("/sign-in");
    await page.getByLabel("Email or username").fill("gus");
    await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL((u) => u.pathname !== "/sign-in");
    await page.goto("/you");
    const on = page.getByRole("button", { name: "Show my learning in Awaken" });
    const off = page.getByRole("button", { name: "Stop showing my learning in Awaken" });
    await on.click();
    await expect(off).toBeVisible();
    await expect(page.getByRole("rowheader", { name: /Mathematics/ })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await off.click();
    await expect(on).toBeVisible();
    await on.click();
    await expect(off).toBeVisible();
    const { data } = await learn().from("awaken_links").select("unlinked_at").eq("user_id", gus).throwOnError();
    expect(data!.filter((l) => l.unlinked_at === null)).toHaveLength(1);
  } finally {
    await clean();
  }
});
