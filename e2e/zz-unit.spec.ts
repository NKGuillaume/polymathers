import { execSync } from "node:child_process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const LESSONS = ["where-does-everything-land", "turn-then-stretch", "flip-the-table", "how-do-you-move-the-middle", "turn-it-where-it-stands", "how-much-paper", "zero-or-nearly-zero", "can-you-get-it-back", "every-poster-in-the-wrong-corner", "checkpoint-a-drawing-app"];

test.beforeAll(() => {
  test.setTimeout(180_000);
  execSync("npm run publish:content -- --target local --allow-draft", { stdio: "inherit" });
});

const [width, half] = process.env.WALK!.split("-").map(Number);
const HALF = LESSONS.length / 2;
  test(`every screen of unit 2 fits and works at ${width}`, async ({ page }) => {
    test.setTimeout(600_000);
    const uma = await userId("uma");
    await cleanupLearner(uma);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "tastes-as-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: uma, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    let where = "";
    page.on("pageerror", (error) => problems.push(`${where}: ${error.message}`));
    page.on("console", (message) => { if (message.type() === "error" && !/posthog|Failed to load resource/i.test(message.text())) problems.push(`${where}: console ${message.text().slice(0, 200)}`); });
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/sign-in");
    await page.getByLabel("Email or username").fill("uma");
    await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await button(page, "Sign in").click();
    await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
    await page.goto("/pathways/tastes-as-arrows");
    await expect(page.getByRole("heading", { name: "Linear Algebra, Hands On" })).toBeVisible();
    await expect(page.getByText("Matrices as transformations")).toBeVisible();
    await expect(page.getByText("Lessons 8 to 17")).toBeVisible();
    for (const lesson of LESSONS.slice(half * HALF, (half + 1) * HALF)) {
      await page.goto(`/lesson/${lesson}`);
      let screens = 0;
      for (; screens < 40; screens++) {
        where = `${lesson} ${screens + 1}`;
        const onward = button(page, "Continue");
        const pass = button(page, "I don't know yet");
        const done = button(page, "Start the checkpoint");
        await expect(onward.or(pass).or(done).first()).toBeVisible();
        if ((await done.count()) || (await page.getByText(/idea you missed|You have seen this one before/).count())) break;
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (wide > 0) problems.push(`${where}: ${wide}px too wide`);
        const cut = await page.evaluate(() => [...document.querySelectorAll("main *, .figure *")].filter((e) => { const s = getComputedStyle(e); return e instanceof HTMLElement && e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1 && s.overflowX === "hidden" && !s.clipPath.includes("inset") && e.clientWidth > 2; }).map((e) => `${e.tagName}.${e.className}`.slice(0, 80)));
        if (cut.length) problems.push(`${where}: cut off ${cut.join(" | ")}`);
        for (const found of (await new AxeBuilder({ page }).analyze()).violations) if (found.impact === "serious" || found.impact === "critical") problems.push(`${where}: ${found.id} ${found.nodes[0].html.slice(0, 160)}`);
        for (let tries = 0; tries < 12 && (await pass.count()) && !(await onward.count()); tries++) {
          await page.waitForTimeout(600);
          if (await pass.count()) await pass.click({ timeout: 5_000 }).catch(() => undefined);
          await page.waitForTimeout(250);
        }
        await onward.click();
      }
      console.log(`${width} ${lesson}: ${screens} screens`);
    }
    console.log(problems.join("\n") || "no problems");
    expect(problems).toEqual([]);
    await cleanupLearner(uma);
  });
