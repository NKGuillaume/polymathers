import { mkdirSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { localDb } from "../tests/integration/db";
import { cleanupLearner, learn } from "./learner";
import { playedLessons } from "./play-data";
import { helpers, Robot } from "./robot";

const RUNS = [
  { name: "computer, all right, by mouse", mode: "right", drags: true, viewport: { width: 1280, height: 900 }, colorScheme: "light" },
  { name: "phone, first answers wrong, by mouse", mode: "wrong", drags: true, viewport: { width: 390, height: 844 }, colorScheme: "dark" },
  { name: "smallest phone, all right, by keyboard", mode: "right", drags: false, viewport: { width: 320, height: 640 }, colorScheme: "light" },
] as const;
const PATHWAY = "tastes-as-arrows";
const SMALLEST_TARGET = 44;
const LESSON_TIMEOUT_MS = 240_000;

const { played: LESSONS, questions: QUESTIONS } = playedLessons();

test.describe.configure({ mode: "parallel" });
for (const [i, run] of RUNS.entries())
  for (const [j, lesson] of LESSONS.entries())
    test(`${lesson.slug}: ${run.name}`, async ({ browser }) => {
      test.setTimeout(LESSON_TIMEOUT_MS);
      const username = `play${i}x${j}`;
      const email = `${username}@example.test`;
      const { auth } = localDb();
      const old = (await learn().from("profiles").select("user_id").eq("username", username).maybeSingle().throwOnError()).data;
      if (old) await auth.admin.deleteUser(old.user_id);
      const made = await auth.admin.createUser({ email, password: process.env.E2E_PASSWORD!, email_confirm: true });
      if (made.error) throw made.error;
      const user = made.data.user.id;
      await learn().from("profiles").insert({ user_id: user, username, timezone: "UTC", verified_human: true }).throwOnError();
      const pathway = (await learn().from("pathways").select("id").eq("slug", PATHWAY).single().throwOnError()).data!;
      await learn().from("enrollments").insert({ user_id: user, pathway_id: pathway.id }).throwOnError();

      const context = await browser.newContext({ viewport: run.viewport, colorScheme: run.colorScheme, reducedMotion: "reduce", baseURL: "http://localhost:3100" });
      const page = await context.newPage();
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
      page.on("console", (message) => message.type() === "error" && problems.push(`console: ${message.text()}`));
      const folder = `test-results/pictures/${i + 1}-${run.mode}-${run.viewport.width}`;
      mkdirSync(folder, { recursive: true });
      let shown = 0;
      const look = async (what: string) => {
        shown++;
        const name = `${lesson.slug}-${String(shown).padStart(2, "0")}-${what}`;
        const { sideways, wide, small } = await page.evaluate((least) => ({
          wide: [...document.querySelectorAll("main *")].filter((one) => one.getBoundingClientRect().right > innerWidth + 0.5).slice(0, 4).map((one) => `${one.tagName} ${one.textContent!.trim().slice(0, 40)}`),
          sideways: document.documentElement.scrollWidth - innerWidth,
          small: [...document.querySelectorAll<HTMLElement>("main button, [data-screen] button, form button")].filter((one) => one.offsetParent && one.getBoundingClientRect().height < least - 0.5).map((one) => one.textContent!.trim().slice(0, 40)),
        }), SMALLEST_TARGET);
        if (sideways > 0) problems.push(`${name}: scrolls sideways by ${sideways}: ${wide.join(" | ")}`);
        if (small.length) problems.push(`${name}: buttons under ${SMALLEST_TARGET} pixels: ${small.join(" | ")}`);
        for (const found of (await new AxeBuilder({ page }).analyze()).violations) if (found.impact === "serious" || found.impact === "critical") problems.push(`${name}: ${found.id}: ${found.nodes.slice(0, 2).map((node) => node.html.slice(0, 160)).join(" ; ")}`);
        await page.screenshot({ path: `${folder}/${name}.jpg`, type: "jpeg", quality: 55, fullPage: true });
      };
      try {
        await page.addInitScript(helpers);
        await page.goto("/sign-in");
        await page.getByLabel("Email or username").fill(username);
        await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
        await page.getByRole("button", { name: "Sign in", exact: true }).click();
        await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
        await page.goto(`/lesson/${lesson.slug}`);
        const robot = new Robot(page, lesson, QUESTIONS, run.mode, run.drags, look);
        try {
          const played = await robot.play();
          console.log("PLAYED", run.name, JSON.stringify(played));
        } catch (error) {
          await page.screenshot({ path: `${folder}/${lesson.slug}-STUCK.jpg`, type: "jpeg", fullPage: true });
          throw error;
        }
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.goto(`/lesson/${lesson.slug}/read`);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await look("read");
        for (const one of new Set(problems)) console.log("PROBLEM", run.name, one);
        expect([...new Set(problems)]).toEqual([]);
      } finally {
        await context.close();
        await cleanupLearner(user);
      }
    });
