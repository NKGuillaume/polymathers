import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const signIn = async (page: Page, who: string) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(who);
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
};
const enrol = async (uid: string) => {
  const p = (await learn().from("pathways").select("id").eq("slug", "series-basics").single().throwOnError()).data!;
  await learn().from("enrollments").upsert({ user_id: uid, pathway_id: p.id }).throwOnError();
};
const watch = (page: Page) => {
  const faults: string[] = [];
  page.on("pageerror", (e) => faults.push(`pageerror ${page.url()} ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error" && !/challenges\.cloudflare|Failed to load resource|ERR_|progress not saved|Turnstile|^Opened: TypeError|Failed to fetch RSC payload/i.test(m.text())) faults.push(`console ${page.url()} ${m.text().slice(0, 300)}`); });
  page.on("response", (r) => { if (r.status() >= 500) faults.push(`HTTP ${r.status()} ${r.request().method()} ${r.url().slice(0, 200)}`); });
  return faults;
};
const SCREENS = ["/today", "/pathways", "/pathways/series-basics", "/lesson/sums", "/lesson/sums/read", "/lesson/sums/recall", "/review", "/practice", "/assessments", "/library", "/you", "/concepts", "/concepts?view=mine", "/concepts?view=series-basics&at=series"];

test("attack: every screen at five sizes", async ({ page }) => {
  test.setTimeout(150_000);
  const uid = await userId("eve"); await cleanupLearner(uid); await enrol(uid);
  const faults = watch(page);
  await signIn(page, "eve");
  for (const [width, height] of [[320, 480], [390, 844], [844, 390], [768, 1024], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    for (const screen of SCREENS) {
      await page.goto(screen);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 1) faults.push(`sideways ${over}px ${width}x${height} ${screen}`);
    }
  }
  await page.context().clearCookies();
  await page.setViewportSize({ width: 320, height: 480 });
  for (const screen of ["/sign-in", "/sign-in?error=callback", "/forgot-password", "/sign-up"]) {
    await page.goto(screen);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 1) faults.push(`sideways ${over}px ${screen}`);
  }
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
});

test("attack: strange addresses", async ({ page }) => {
  test.setTimeout(120_000);
  const uid = await userId("fay"); await cleanupLearner(uid); await enrol(uid);
  const faults = watch(page);
  await signIn(page, "fay");
  const odd = ["%00", "..%2f..%2fetc", "%27%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E", "a".repeat(3000), "%F0%9F%8D%8C", "__proto__", "constructor", "a,b)", "sums%20", "SUMS", "%2C.or(id.gt.0)"];
  const views = ["__proto__", "constructor", "toString", "", "mine&view=all", "series-basics&at=nope", "all&at=__proto__", "%00", "series-basics&at=" + "a".repeat(2000)];
  const seen: string[] = [];
  for (const path of [...odd.flatMap((o) => [`/lesson/${o}`, `/lesson/${o}/read`, `/lesson/${o}/recall`, `/pathways/${o}`]), ...views.map((v) => `/concepts?view=${v}`)]) {
    const r = await page.goto(path).catch((e: Error) => { faults.push(`goto ${path.slice(0, 60)} ${e.message.slice(0, 120)}`); return null; });
    const text = await page.locator("body").innerText();
    seen.push(`${r?.status()} ${path.slice(0, 50)} ${/went wrong|Application error|Internal/i.test(text) ? "ERROR SCREEN" : "ok"}`);
  }
  console.log(seen.join("\n"));
  console.log("half a letter:", (await page.request.get("/lesson/%E0%A4%A")).status());
  await page.context().clearCookies();
  for (const next of ["//evil.example", "https://evil.example", "/\\evil.example", "javascript:alert(1)", "/%09/evil.example", "a".repeat(5000)]) {
    await page.goto(`/sign-in?next=${encodeURIComponent(next)}`);
    await page.getByLabel("Email or username").fill("fay"); await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await page.waitForURL((u) => u.pathname !== "/sign-in");
    expect(new URL(page.url()).host).toBe("localhost:3100");
    await page.context().clearCookies();
  }
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
  expect(seen.filter((s) => s.includes("ERROR SCREEN"))).toEqual([]);
});

test("attack: a lesson with the connection cut, double taps, back and forward, two tabs", async ({ page, context }) => {
  test.setTimeout(120_000);
  const uid = await userId("gus"); await cleanupLearner(uid); await enrol(uid);
  const reached = async () => (await learn().from("lesson_progress").select("section_reached").eq("user_id", uid).maybeSingle().throwOnError()).data?.section_reached ?? null;
  const faults = watch(page);
  await signIn(page, "gus");
  await page.goto("/pathways/series-basics");
    await page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
  await page.goto("/lesson/sums");
  const again = page.getByRole("button", { name: "Save again" });
  await expect(again).toBeVisible();
  await again.dblclick(); await again.dblclick();
  await expect(again).toBeVisible();
  await page.unrouteAll({ behavior: "wait" });
  await context.setOffline(true);
  await page.getByRole("button", { name: "Continue", exact: true }).dblclick();
  await expect(again).toBeVisible();
  await context.setOffline(false);
  if (await again.count()) await again.dblclick();
  await expect(again).toBeHidden({ timeout: 10_000 });
  expect(await reached()).toBe("sequence");
  await page.goBack(); await page.goForward(); await page.goBack(); await page.goForward();
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  const other = await context.newPage();
  await other.goto("/lesson/sums"); await page.reload();
  await expect(page.getByRole("link", { name: /Your place is saved/ })).toBeVisible();
  await expect(other.getByRole("link", { name: /Your place is saved/ })).toBeVisible();
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
});

test("attack: the graph, switched fast on a slow connection, then signed out", async ({ page }) => {
  test.setTimeout(90_000);
  const uid = await userId("hal"); await cleanupLearner(uid); await enrol(uid);
  const faults = watch(page);
  await signIn(page, "hal");
  await page.goto("/concepts?view=series-basics");
  await page.route("**/concepts**", async (r) => { if (r.request().method() === "POST") await new Promise((x) => setTimeout(x, 1500)); await r.continue(); });
  const all = page.getByRole("button", { name: "All concepts" }), mine = page.getByRole("button", { name: "My pathways" });
  for (let i = 0; i < 6; i++) { await all.click(); await mine.click(); }
  await all.dblclick();
  await expect(page.getByText("Loading the rest of the graph")).toBeHidden({ timeout: 15_000 });
  await expect(all).toHaveAttribute("aria-pressed", "true");
  expect(new URL(page.url()).search).toBe("");
  await page.unrouteAll({ behavior: "wait" });
  await page.getByRole("button", { name: /^Series New/ }).click();
  await page.getByRole("link", { name: "Learn it" }).click();
  await page.waitForURL(/\/lesson\//);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Concept graph", level: 1 })).toBeVisible();
  await page.goto("/concepts");
  await page.context().clearCookies();
  await page.getByRole("button", { name: /^Series New/ }).click();
  await expect(page.getByText("This idea's details didn't load.")).toBeVisible();
  await page.getByRole("button", { name: "Try again" }).dblclick();
  await expect(page.getByText("This idea's details didn't load.")).toBeVisible();
  console.log("signed out on the graph:", page.url(), (await page.getByRole("alert").allInnerTexts()).join("|"));
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
});

test("attack: links tapped quickly while pages load slowly, and a page that never answers", async ({ page }) => {
  test.setTimeout(90_000);
  const uid = await userId("ivy"); await cleanupLearner(uid); await enrol(uid);
  const faults = watch(page);
  await signIn(page, "ivy");
  await page.waitForLoadState("networkidle");
  await page.route((u) => u.searchParams.has("_rsc"), async (r) => { await new Promise((x) => setTimeout(x, 1200)); await r.continue().catch(() => {}); });
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const name of ["Pathways", "Review", "Concept graph", "You", "Today", "Pathways"]) await nav.getByRole("link", { name, exact: true }).click();
  await expect(page).toHaveURL(/\/pathways$/);
  await expect(page.getByRole("heading", { name: "Pathways", level: 1 })).toBeVisible();
  await expect(page.locator(".animate-loading")).toHaveCount(0);
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await page.context().setOffline(true);
  await nav.getByRole("link", { name: "Review", exact: true }).click();
  await page.waitForTimeout(3000);
  console.log("offline tap:", page.url(), (await page.locator("body").innerText()).slice(0, 200).replaceAll("\n", " / "));
  await page.context().setOffline(false);
  await page.goto("/you");
  await expect(page.getByRole("heading", { name: "You", level: 1 })).toBeVisible();
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
});

test("attack: signing in and answering with the keyboard only", async ({ page }) => {
  const uid = await userId("jon"); await cleanupLearner(uid); await enrol(uid);
  const faults = watch(page);
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").focus();
  await page.keyboard.type("jon");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Password")).toBeFocused();
  await page.keyboard.type(process.env.E2E_PASSWORD!);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Forgot your password?" })).toBeFocused();
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeEnabled();
  await page.getByLabel("Password").press("Enter");
  await page.waitForURL(/\/today$/);
  await page.goto("/lesson/sums");
  const check = page.getByRole("button", { name: "Check", exact: true }), onward = page.getByRole("button", { name: "Continue", exact: true });
  while (!(await check.count())) { await onward.focus(); await page.keyboard.press("Enter"); await expect(onward.or(check)).toBeVisible(); }
  for (const name of ["list", "order"]) { await page.getByRole("button", { name, exact: true }).focus(); await page.keyboard.press("Space"); }
  await check.focus(); await page.keyboard.press("Enter");
  await expect(onward).toBeVisible();
  await cleanupLearner(uid);
  expect(faults).toEqual([]);
});

test("attack: the reset form", async ({ page, request }) => {
  test.setTimeout(90_000);
  const faults = watch(page);
  let asks = 0;
  page.on("request", (r) => { if (r.url().endsWith("/api/auth/forgot-password")) asks++; });
  await page.goto("/forgot-password");
  const send = page.getByRole("button", { name: "Email me a link" });
  await expect(send).toBeEnabled();
  await send.click();
  expect(asks).toBe(0);
  await page.getByLabel("Email or username").fill("nobody <script>@x.y");
  await send.dblclick();
  await expect(page.getByText("If you have an account, a link is on its way to your email.")).toBeVisible();
  expect(asks).toBe(1);
  const headers = { origin: "http://localhost:3100", "content-type": "application/json" };
  const answers: string[] = [];
  for (const path of ["/api/auth/forgot-password", "/api/auth/new-password"])
    for (const data of ["", "[]", "null", "{", '"x"', '{"password":null}', '{"password":{"a":1}}', '{"identifier":["a"],"turnstileToken":{}}', `{"password":"${"a".repeat(200_000)}"}`]) {
      const r = await request.post(path, { headers, data });
      answers.push(`${r.status()} ${path} ${data.slice(0, 30)}`);
      if (r.status() >= 500) faults.push(answers.at(-1)!);
    }
  for (const path of ["/auth/callback", "/auth/callback?code=", "/auth/callback?code=nope", "/auth/callback?error=access_denied&error_code=otp_expired", "/auth/callback?code=x&next=//evil.example"]) {
    await page.goto(path);
    expect(page.url()).toBe("http://localhost:3100/sign-in?error=callback");
  }
  console.log(answers.join("\n"));
  expect(faults).toEqual([]);
});
