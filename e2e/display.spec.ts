import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, learn, solveHalveIt, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;
test.use({ actionTimeout: 15_000 });

async function start(page: Page, username: string) {
  const uid = await userId(username);
  await cleanupLearner(uid);
  const pathway = (await learn().from("pathways").select("id").eq("slug", "worked-examples").single().throwOnError()).data!;
  await learn().from("enrollments").insert({ user_id: uid, pathway_id: pathway.id }).throwOnError();
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(username);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
  return uid;
}
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
async function advance(page: Page, until: Locator) {
  await expect(async () => {
    if (await until.count()) return;
    await page.locator("button:not([aria-disabled=true]):not(:disabled)").filter({ hasText: /^(Continue|I don't know yet)$/ }).first().click({ timeout: 1000 });
    expect(await until.count()).toBeGreaterThan(0);
  }).toPass({ timeout: 60_000, intervals: [200] });
}
const axe = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.evaluate(async () => { await Promise.allSettled(document.getAnimations().map((animation) => animation.finished)); });
    const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(violations).toEqual([]);
  }
};
const fits = async (page: Page) => expect(await page.evaluate(() => document.scrollingElement!.scrollWidth - document.scrollingElement!.clientWidth)).toBeLessThanOrEqual(0);
const top = async (l: Locator) => l.evaluate((e) => Math.round(e.getBoundingClientRect().top + window.scrollY));

test("a lesson opens with its explanation, a figure can be operated, a term explains itself, and wrong lines are spotted", async ({ page }) => {
  test.setTimeout(150_000);
  const ivy = await start(page, "ivy");
  try {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto("/lesson/halve-it");
    await expect(page.getByRole("heading", { name: "Throw half away" })).toBeVisible();
    await expect(button(page, "Check")).toHaveCount(0);
    await button(page, "Continue").click();

    const dial = page.getByRole("slider", { name: "Numbers in the list" });
    const more = page.getByRole("link", { name: "Read more" });
    const before = await top(more);
    await expect(dial).toHaveAttribute("aria-valuetext", "64");
    await button(page, "One step on").click();
    await expect(dial).toHaveAttribute("aria-valuetext", "1,024");
    await expect(page.getByRole("status")).toContainText("Numbers in the list: 1,024. The list is sixteen times longer");
    await page.keyboard.press("ArrowLeft");
    await expect(dial).toHaveAttribute("aria-valuetext", "64");
    await dial.focus();
    await page.keyboard.press("End");
    await expect(dial).toHaveAttribute("aria-valuetext", "1,000,000");
    await expect(button(page, "One step on")).toHaveAttribute("aria-disabled", "true");
    await expect(page.getByRole("img", { name: /1,000,000 numbers/ })).toBeVisible();
    await expect(page.getByRole("img", { name: /Two bars for a list/ })).toHaveCount(1);
    expect(await top(more)).toBe(before);
    await expect(page.getByRole("heading", { name: "Throw half away" })).toBeVisible();

    const word = button(page, "list of numbers");
    const card = page.getByRole("group", { name: "Sequence" });
    await expect(card).toBeHidden();
    await word.click();
    await expect(card).toContainText("An ordered list of numbers.");
    await expect(card.getByRole("link", { name: "Open the lesson: Sums" })).toHaveAttribute("href", "/lesson/sums");
    await fits(page);
    await axe(page);
    await page.keyboard.press("Escape");
    await expect(card).toBeHidden();
    await page.mouse.move(2, 700);
    await word.blur();
    await page.keyboard.press("Tab");
    await word.focus();
    await expect(card).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(card.getByRole("link")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(card).toBeHidden();
    await expect(word).toBeFocused();

    const go = button(page, "Continue");
    const skip = button(page, "I don't know yet");
    await go.click();
    await page.getByRole("radio", { name: "1", exact: true }).check({ force: true });
    await button(page, "Check").click();
    await expect(page.getByText("If it is wrong, 99 numbers are left.")).toBeVisible();
    await go.click();
    await skip.click();
    await go.click();
    await expect(page.getByRole("heading", { name: "Search by halves" })).toBeVisible();
    await advance(page, button(page, "right"));
    await expect(page.getByText("What is left: 7 and 9.")).toBeVisible();
    expect(await top(page.getByText("Too small, so go"))).toBeGreaterThan(await top(page.getByText("Look at the middle:")));
    await button(page, "5").click();
    await button(page, "right").click();
    await button(page, "Check").click();
    await go.click();

    const add = (line: string) => button(page, `Add: ${line}`);
    const program = page.getByRole("list", { name: "Your program" });
    await add("def search(nums, target):").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("1 of 7 placed")).toBeVisible();
    await expect(page.locator("[data-add]:focus")).toHaveCount(1);
    for (const line of ["mid = (low + high) // 2", "low, high = 0, len(nums) - 1", "while low < high:", "if nums[mid] == target: return mid", "if nums[mid] < target: low = mid + 1"]) await add(line).click();
    await expect(button(page, "Check")).toBeDisabled();
    await add("else: high = mid - 1").click();
    await expect(page.getByText("7 of 7 placed")).toBeVisible();
    await expect(add("while low <= high:")).toBeDisabled();
    await button(page, "Move down: mid = (low + high) // 2").focus();
    await page.keyboard.press("Enter");
    await expect(button(page, "Move down: mid = (low + high) // 2")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(program.getByRole("listitem").nth(3)).toContainText("mid = (low + high) // 2");
    await fits(page);
    await axe(page);
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Partly there" })).toBeVisible();
    await expect(page.getByText("This stops while one number is still unread.")).toBeVisible();
    await expect(page.getByRole("list", { name: "The right program" }).getByLabel("Right", { exact: true })).toHaveCount(6);
    await expect(page.getByRole("list", { name: "The right program" }).getByText("You left it out")).toHaveCount(1);
    await expect(page.getByRole("list", { name: "You used, but it does not belong" }).getByRole("listitem")).toHaveCount(1);
    await fits(page);
    await axe(page);
    await go.click();

    await advance(page, add("def search(nums, target):"));
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const line of ["def search(nums, target):", "low, high = 0, len(nums) - 1", "while low < high:", "mid = (low + high) // 2", "if nums[mid] == target: return mid", "if nums[mid] < target: low = mid + 1", "else: high = mid - 1"]) await add(line).click();
    const from = (await add("while low <= high:").boundingBox())!;
    const to = (await button(page, "Take out: while low < high:").boundingBox())!;
    await page.mouse.move(from.x + 40, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + 40, to.y + to.height / 2, { steps: 8 });
    await page.mouse.up();
    await expect(program.getByRole("listitem").nth(2)).toContainText("while low <= high:");
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
    await go.click();
    await finishLesson(page, undefined, solveHalveIt);

    const map = page.getByRole("region", { name: "Where this fits" });
    await expect(map.getByRole("heading", { level: 3 })).toHaveText(["Builds on", "This lesson"]);
    await expect(map.getByRole("link", { name: /Sequence/ })).toHaveAttribute("href", "/lesson/sums");
    await expect(map.getByRole("link", { name: /Sequence/ })).toContainText("In Series Basics");
    await axe(page);
    await page.setViewportSize({ width: 320, height: 740 });
    await fits(page);
  } finally {
    await cleanupLearner(ivy);
  }
});

const MIN_READABLE_ITEM_WIDTH = 100;
const SORT_SCREENS = [
  { width: 1280, height: 900 },
  { width: 390, height: 844 },
];
const WRONG_GROUPS = [
  ["Open a phone book in the middle", "Walks through the items in order"],
  ["Read a list from the top", "Removes a single card each step"],
  ["Take one card off a pile", "Throws away half of what is left"],
];

for (const screen of SORT_SCREENS)
  test(`a wrongly sorted item stays readable at ${screen.width}x${screen.height}`, async ({ page }) => {
    const ivy = await start(page, "ivy");
    try {
      await page.setViewportSize(screen);
      await page.goto("/lesson/halve-it");
      await advance(page, button(page, WRONG_GROUPS[0][0]));
      for (const [item, group] of WRONG_GROUPS) {
        await button(page, item).click();
        await button(page, `Put it in ${group}`).click();
      }
      await button(page, "Check").click();
      await expect(page.getByLabel("Not right")).toHaveCount(WRONG_GROUPS.length);
      for (const [item] of WRONG_GROUPS) {
        const box = (await page.getByText(item, { exact: true }).first().boundingBox())!;
        expect(box.width).toBeGreaterThanOrEqual(MIN_READABLE_ITEM_WIDTH);
      }
      await fits(page);
    } finally {
      await cleanupLearner(ivy);
    }
  });

test("typed gaps: two free tries with a reply, then a word bank, and help is not a full answer", async ({ page }) => {
  test.setTimeout(120_000);
  const jon = await start(page, "jon");
  const attempts = async () => (await learn().from("attempts").select("score").eq("user_id", jon).order("created_at").throwOnError()).data!.map((a) => a.score);
  try {
    await page.setViewportSize({ width: 320, height: 740 });
    const { data: lesson } = await learn().from("lessons").select("id").eq("slug", "halve-it").single().throwOnError();
    await learn().from("lesson_progress").insert({ user_id: jon, lesson_id: lesson!.id, section_reached: "search" }).throwOnError();
    await page.goto("/lesson/halve-it");
    await finishLesson(page, undefined, solveHalveIt);
    await learn().from("attempts").delete().eq("user_id", jon).throwOnError();
    await button(page, "Start the checkpoint").click();

    const gap = (n: number) => page.getByRole("textbox", { name: new RegExp(`^Gap ${n} of`) });
    await expect(page.getByText("Halve the pile until one card is left.")).toBeVisible();
    await expect(gap(1)).toHaveAttribute("autocapitalize", "none");
    await gap(1).fill("1");
    await page.keyboard.press("Enter");
    await expect(gap(2)).toBeFocused();
    await page.keyboard.type("/");
    await page.keyboard.press("Enter");
    await page.keyboard.type("cards");
    await page.keyboard.press("Enter");

    await expect(page.getByText("One gap is not right yet.")).toBeVisible();
    await expect(page.getByText("One slash gives 2.5 for 5 cards.")).toBeVisible();
    const reply = (await page.getByText("Nothing is saved yet. Change it and check again.").boundingBox())!;
    expect(reply.y + reply.height).toBeLessThanOrEqual((await button(page, "Check").boundingBox())!.y);
    await expect(gap(2)).toBeFocused();
    await expect(gap(2)).toHaveAttribute("aria-invalid", "true");
    await expect(gap(1)).not.toHaveAttribute("aria-invalid", "true");
    await expect(gap(3)).toHaveValue("cards");
    expect(await attempts()).toEqual([]);
    await axe(page);

    await gap(2).fill("%");
    await expect(gap(2)).not.toHaveAttribute("aria-invalid", "true");
    await page.keyboard.press("Enter");
    const bank = page.getByRole("group", { name: "Pieces to choose from" });
    await expect(bank).toBeVisible();
    expect(await attempts()).toEqual([]);
    await bank.getByRole("button", { name: "//", exact: true }).click();
    await expect(button(page, "Gap 2: //")).toBeVisible();
    await fits(page);
    await axe(page);
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Every gap is right" })).toBeVisible();
    await expect(page.getByText("Partly there")).toHaveCount(0);
    await expect(page.getByLabel("Right", { exact: true })).toHaveCount(3);
    expect(await attempts()).toEqual([0.6]);
    expect((await learn().from("attempts").select("helped").eq("user_id", jon).throwOnError()).data).toEqual([{ helped: true }]);
    await axe(page);
    await button(page, "Next question").click();

    await expect(page.getByText("Fill the two lines that move the borders.")).toBeVisible();
    await gap(1).fill("1+mid");
    await gap(2).fill("mid-1");
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
    await expect(page.getByText("1+mid")).toBeVisible();
    await expect(page.getByLabel("Right", { exact: true })).toHaveCount(2);
  } finally {
    await cleanupLearner(jon);
  }
});

test("the front page task works without an account", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Try the movie puzzle" }).click();
  const task = page.getByRole("region", { name: "Try the movie puzzle" });
  await task.getByRole("button", { name: "Priya", exact: true }).click();
  await task.getByRole("button", { name: "Leo", exact: true }).click();
  await task.getByRole("button", { name: "Check" }).click();
  await expect(task.getByText("two comedies for every thriller")).toBeVisible();
});

test("visitors can retry, finish the demo and explore physics by keyboard", async ({ page }) => {
  await page.goto("/");
  const task = page.getByRole("region", { name: "Try the movie puzzle" });
  for (const [first, second, next] of [
    ["Leo", "Priya", "Try again"],
    ["Priya", "Leo", "Next puzzle"],
    ["Orbit", "Echo", "Next puzzle"],
    ["B", "40%", "Finish demo"],
  ]) {
    for (const name of [first, second, "Check", next]) {
      await task.getByRole("button", { name, exact: true }).press("Enter");
    }
  }
  await expect(task.getByText("Demo complete")).toBeVisible();
  await task.getByRole("link", { name: "Explore another subject" }).press("Enter");
  await page.locator("summary").filter({ hasText: "Physics" }).press("Enter");
  await expect(page.getByText(/Split the launch velocity/)).toBeVisible();
});

test("password visibility keeps the field label unique", async ({ page }) => {
  await page.goto("/sign-in");
  const field = page.getByLabel("Password");
  await expect(field).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(field).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(field).toHaveAttribute("type", "password");
});

test("phone visitors can retry in place and replay from the headline", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "Try the movie puzzle" }).click();
  const task = page.getByRole("region", { name: "Try the movie puzzle" });
  for (const name of ["Leo", "Priya", "Check"]) await task.getByRole("button", { name, exact: true }).click();
  const retry = task.getByRole("button", { name: "Try again" });
  await expect(retry).toBeInViewport({ ratio: 1 });
  await expect(task.getByRole("button", { name: "Next puzzle" })).toBeInViewport({ ratio: 1 });
  await retry.click();
  for (const name of ["Next puzzle", "Next puzzle", "Finish demo"]) {
    await task.getByRole("button", { name: "I don't know yet" }).click();
    await task.getByRole("button", { name }).click();
  }
  await page.getByRole("link", { name: "Play again" }).click();
  await expect(task.getByText("Puzzle 1 of 3")).toBeVisible();
  await expect(task.getByRole("button", { name: "Check" })).toBeDisabled();
});

test("each subject offers a keyboard-accessible lesson sample", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#subjects details");
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) {
    await card.locator("summary").press("Enter");
    const open = card.getByRole("button", { name: "Preview a lesson" });
    await open.click();
    const dialog = page.getByRole("dialog");
    await dialog.locator("button[aria-pressed]").first().press("Enter");
    await expect(dialog.getByRole("status")).toContainText(/Correct|Not quite/);
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  }
});

test("verification errors offer a way to retry and recovery remains available", async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (route) => route.abort());
  await page.goto("/sign-in");
  await expect(page.getByRole("button", { name: "Reload page" })).toBeVisible();
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page.getByRole("heading", { name: "Reset your password" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Send reset link" })).toBeDisabled();
});

test("sign in stays in place as verification finishes and accepts the first click", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `window.turnstile = {
        render(box, options) {
          window.addEventListener("test-verified", () => {
            box.style.height = "65px";
            options.callback("test");
          });
          box.dataset.ready = "yes";
          return "widget";
        },
        reset() {},
        remove() {}
      }`,
    }),
  );
  await page.route("**/api/auth/password", (route) => route.fulfill({ status: 400, json: { error: "Test response" } }));
  await page.goto("/sign-in");
  await page.locator('[data-ready="yes"]').waitFor({ state: "attached" });
  await page.getByLabel("Email or username").fill("demo");
  await page.getByLabel("Password").fill("demo");
  const submit = page.getByRole("button", { name: "Sign in", exact: true });
  await expect(submit).toBeDisabled();
  await page.evaluate(() => document.fonts.ready);
  const before = await submit.boundingBox();
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(720);
  await page.evaluate(() => window.dispatchEvent(new Event("test-verified")));
  await expect(submit).toBeEnabled();
  expect((await submit.boundingBox())?.y).toBe(before?.y);
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(640);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await submit.click();
  await expect(page.getByText("Test response")).toBeVisible();
});
