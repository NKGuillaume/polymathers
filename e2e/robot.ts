import type { ElementHandle, Page } from "@playwright/test";
import type { FitBoard } from "../lib/content/fit";
import type { ShadowBoard } from "../lib/content/shadow";
import { solveBoard, solveMachine } from "../tests/unit/solve-board";
import { solveFit, solveShadow } from "../tests/unit/solve-shadow-fit";
import type { Played, PlayedLesson } from "./play-data";

type Spot = [number, number];
type Finder = { by: "button" | "css" | "text"; name?: string; css?: string; nth?: number; inForm?: boolean };
export type Mode = "right" | "wrong";

const MOST_SCREENS = 60;
const MOST_RECALL = 40;
const CLICK = { timeout: 8000 };
const CLICK_TRIES = 4;
const WRONG_BY = 17;
const PLANE = { edge: 38, height: 250 };
const DRAG_STEPS = [0.3, 0.6, 1];

export function helpers() {
  const w = window as unknown as { robot: Record<string, unknown> };
  const plain = (text: string | null) => (text ?? "").replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
  const all = (css: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(css)];
  const find = ({ by, name, css = "button", nth = 0, inForm }: Finder) => {
    const root = (inForm && document.querySelector("form")) || document;
    const found = by === "css" ? all(css, root) : all(by === "button" ? "button" : css, root).filter((one) => plain(one.textContent) === plain(name!));
    return found[nth] ?? null;
  };
  const question = () => {
    const form = document.querySelector("form") as unknown as Record<string, unknown> | null;
    const key = form && Object.keys(form).find((one) => one.startsWith("__reactFiber$"));
    type Fiber = { memoizedProps?: { question?: { slug?: string } }; return?: Fiber };
    for (let fiber = key ? (form![key] as Fiber) : undefined; fiber; fiber = fiber.return) if (fiber.memoizedProps?.question?.slug) return fiber.memoizedProps.question.slug;
    return null;
  };
  const parts = () => all("form [role=group][aria-labelledby]").filter((group) => /-ask-/.test(group.getAttribute("aria-labelledby")!) && group.tabIndex === -1);
  const inPart = (i: number, css: string, name?: string) => all(css, parts()[i]).find((one) => name === undefined || plain(one.textContent) === plain(name)) ?? null;
  const tip = (name: string) => all("[data-tip]").find((one) => one.getAttribute("aria-label")!.startsWith(`${name}:`)) ?? null;
  const isAlive = () => {
    const shown = document.querySelector("form") ?? document.querySelector("h1");
    return !!shown && Object.keys(shown).some((one) => one.startsWith("__reactFiber$"));
  };
  const state = () => ({
    isAlive: isAlive(),
    question: question(),
    parts: parts().length,
    verdict: document.querySelector("[data-verdict]")?.getAttribute("aria-label") ?? null,
    alert: plain(document.querySelector("form [role=alert]")?.textContent ?? "") || null,
    isBusy: !!find({ by: "button", name: "Checking…" }),
    isOver: !!find({ by: "button", name: "Start the checkpoint" }),
    intro: plain(document.querySelector("form p")?.textContent ?? ""),
    title: plain(document.querySelector("h1")?.textContent ?? ""),
    heading: plain(document.querySelector("h2")?.textContent ?? ""),
    captions: all(".figure p").map((one) => plain(one.textContent)),
    finished: all("[role=status]").some((one) => /That’s all of it/.test(one.textContent ?? "") && !one.closest("[aria-hidden]")),
  });
  w.robot = { find, inPart, tip, state };
}
type InPage = { robot: { find: (f: Finder) => HTMLElement | null; inPart: (i: number, css: string, name?: string) => HTMLElement | null; tip: (name: string) => HTMLElement | null; state: () => State } };
type State = { isAlive: boolean; question: string | null; parts: number; verdict: string | null; alert: string | null; isBusy: boolean; isOver: boolean; intro: string; title: string; heading: string; captions: string[]; finished: boolean };

const spotOf = (label: string): Spot => {
  const found = /: (−?[\d.]+)[^,]*, (−?[\d.]+)/.exec(label.replace(/-/g, "−"));
  if (!found) throw new Error(`no spot in "${label}"`);
  return [found[1], found[2]].map((n) => Number(n.replace("−", "-"))) as Spot;
};

export class Robot {
  constructor(private page: Page, private lesson: PlayedLesson, private questions: Map<string, Played>, private mode: Mode, private drags: boolean, private look: (what: string) => Promise<void>) {}

  state = () => this.page.evaluate(() => (window as unknown as InPage).robot.state());
  async until(test: (state: State) => boolean, what: string): Promise<State> {
    for (let i = 0; i < 400; i++) {
      const state = await this.state().catch(() => null);
      if (state?.isAlive && test(state)) return state;
      await this.page.waitForTimeout(25);
    }
    throw new Error(`waited for ${what}`);
  }
  private async element(got: Promise<{ asElement(): unknown }>, what: string) {
    const element = (await got).asElement() as ElementHandle<HTMLElement> | null;
    if (!element) throw new Error(`no ${what}`);
    return element;
  }
  find = (finder: Finder) => this.element(this.page.evaluateHandle((f) => (window as unknown as InPage).robot.find(f), finder), finder.name ?? finder.css ?? "element");
  private async click(look: () => Promise<ElementHandle<HTMLElement>>) {
    for (let i = 1; ; i++) {
      try {
        return await (await look()).click(CLICK);
      } catch (error) {
        if (i === CLICK_TRIES || !/not attached|detached/.test(String(error))) throw error;
      }
    }
  }
  press = (finder: Finder) => this.click(() => this.find(finder));
  pressInPart = (part: number, css: string, name?: string) => this.click(() => this.inPart(part, css, name));
  button = (name: string, nth = 0) => this.press({ by: "button", name, nth });
  inPart = (part: number, css: string, name?: string) => this.element(this.page.evaluateHandle(([i, c, n]) => (window as unknown as InPage).robot.inPart(i as number, c as string, n as string | undefined), [part, css, name] as const), `${name ?? css} in part ${part + 1}`);
  tip = (name: string) => this.element(this.page.evaluateHandle((n) => (window as unknown as InPage).robot.tip(n), name), name);
  spot = async (name: string) => spotOf((await (await this.tip(name)).getAttribute("aria-label"))!);

  async walk(name: string, [toX, toY]: Spot, from?: Spot) {
    const [x, y] = from ?? (await this.spot(name));
    for (let i = 0; i < Math.abs(toX - x); i++) await (await this.tip(name)).press(toX > x ? "ArrowRight" : "ArrowLeft");
    for (let i = 0; i < Math.abs(toY - y); i++) await (await this.tip(name)).press(toY > y ? "ArrowUp" : "ArrowDown");
  }
  async drag(plane: { x: Spot; y: Spot }, name: string, to: Spot) {
    const tip = await this.tip(name);
    await tip.evaluate((one) => one.closest("svg")!.scrollIntoView({ block: "center" }));
    const from = await this.spot(name);
    const { x, y, unit } = await tip.evaluate((one, { edge, height, across, up }) => {
      const svg = one.closest("svg")!;
      const width = svg.viewBox.baseVal.width;
      const box = one.getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2, unit: (Math.min((width - edge) / across, height / up) * svg.getBoundingClientRect().width) / width };
    }, { ...PLANE, across: plane.x[1] - plane.x[0], up: plane.y[1] - plane.y[0] });
    const { mouse } = this.page;
    await mouse.move(x, y);
    await mouse.down();
    for (const share of DRAG_STEPS) await mouse.move(x + (to[0] - from[0]) * unit * share, y - (to[1] - from[1]) * unit * share, { steps: 3 });
    await mouse.up();
  }

  private async stepped(q: Played, isRight: boolean) {
    if (q.options.confidence) await this.press({ by: "css", css: "[role=group] button", inForm: true });
    for (let i = 0; i < q.options.parts.length; i++) {
      const part = q.options.parts[i], key = q.key.parts[i];
      await this.until((now) => !now.isBusy && now.parts > i, `part ${i + 1} of ${q.slug}`);
      if (part.kind === "choice" || part.kind === "fix") {
        const rights: string[] = key.right.split(",");
        const input = part.kind === "fix" && !!key.accept?.length && (await this.page.evaluate((n) => !!(window as unknown as InPage).robot.inPart(n, "input"), i));
        if (input) await (await this.inPart(i, "input")).fill(isRight ? key.accept[0] : "surely wrong");
        else for (const one of part.bank.filter((o: { key: string }) => rights.includes(o.key) === isRight).slice(0, isRight ? undefined : (part.take ?? 1))) await this.pressInPart(i, "button", one.text);
      } else if (part.kind === "line") {
        const wanted = isRight ? Number(key.right) : [1, 2, 0].find((n) => String(n) !== key.right)!;
        if (wanted === 0) await this.button("Nothing’s wrong");
        else await this.press({ by: "css", css: "ol li button", nth: wanted - 1, inForm: true });
      } else if (part.kind === "number") await (await this.inPart(i, "input")).fill(String(isRight ? key.value : key.value + WRONG_BY));
      else throw new Error(`the robot can't answer a part of kind ${part.kind}`);
      await this.button("Check");
      const now = await this.until((state) => !state.isBusy && (state.parts > i + 1 || !!state.verdict || !!state.alert), `a reply to part ${i + 1} of ${q.slug}`);
      if (now.alert && part.kind === "fix") i--;
      else if (now.alert) throw new Error(`${q.slug}: ${now.alert}`);
    }
  }
  private async reorder(order: string[]) {
    const now = () => this.page.evaluate(() => [...document.querySelectorAll<HTMLElement>("[data-move]")].flatMap((one) => (one.dataset.move!.endsWith("-1") ? [one.dataset.move!.slice(0, -2)] : [])));
    const up = async (piece: string) => this.press({ by: "css", css: `[data-move="${piece}-1"]` });
    for (let i = 0; i < order.length; i++) for (let n = 0; n < order.length && (await now())[i] !== order[i]; n++) await up(order[i]);
    await up(order[1]);
    await up(order[0]);
  }
  private async single(q: Played, isRight: boolean) {
    const { solution } = q.key;
    if (q.format === "choice") {
      const label = q.options.find((o: { key: string }) => (o.key === q.key.correct) === isRight).text;
      const nth = await this.page.evaluate((text) => [...document.querySelectorAll("form label")].findIndex((one) => one.textContent!.replace(/[`*]/g, "").replace(/\s+/g, " ").trim().startsWith(text)), label.replace(/[`*]/g, "").replace(/\s+/g, " ").trim());
      await this.press({ by: "css", css: "form label", nth });
    } else if (q.format === "numeric") await (await this.find({ by: "css", css: "input", inForm: true })).fill(String(isRight ? q.key.value : q.key.value + WRONG_BY));
    else if (q.format === "blanks") {
      const bank: { key: string; text: string }[] = q.options.bank;
      const pieces = isRight ? solution : [...bank.map((b) => b.key).filter((k) => !solution.includes(k)), ...solution.toReversed()].slice(0, solution.length);
      for (const piece of pieces) await this.press({ by: "text", css: ".flex-wrap button:not([data-gap])", name: bank.find((b) => b.key === piece)!.text, inForm: true });
    } else if (q.format === "fix") {
      await this.press({ by: "css", css: "ol li button", nth: isRight ? solution[0] : (solution[0] + 1) % q.options.lines.length, inForm: true });
      await this.press({ by: "css", css: ".justify-items-start button", nth: q.options.bank.findIndex((b: { key: string }) => (b.key === solution[1]) === isRight), inForm: true });
    } else if (q.format === "order" && q.options.use !== undefined) {
      for (const piece of isRight ? solution : solution.toReversed()) await this.press({ by: "css", css: `[data-add="${piece}"]` });
    } else if (q.format === "order") await this.reorder(isRight ? solution : solution.toReversed());
    else if (q.format === "sort")
      for (let i = 0; i < q.options.bank.length; i++) {
        await this.press({ by: "text", css: "[data-drop=bank] button", name: q.options.bank[i].text, inForm: true });
        await this.press({ by: "css", css: `[data-drop="${isRight ? solution[i] : (solution[i] + 1) % q.options.bins.length}"] > button`, inForm: true });
      }
    else throw new Error(`the robot can't answer the format ${q.format}`);
    await this.button("Check");
  }
  async answer(slug: string, isRight: boolean) {
    const q = this.questions.get(slug);
    if (!q) throw new Error(`unknown question ${slug}`);
    await (q.format === "steps" ? this.stepped(q, isRight) : this.single(q, isRight));
    const { verdict } = await this.until((state) => !!state.verdict, `a verdict on ${slug}`);
    if ((verdict === "Correct") !== isRight) throw new Error(`${slug}: answered ${isRight ? "right" : "wrong"}, and the app says ${verdict}`);
  }

  private async figure(captions: string[]) {
    const figure = this.lesson.figures.find((one) => "tasks" in one && captions.includes(one.caption.replace(/[`*]/g, "").replace(/\s+/g, " ").trim()));
    if (!figure) {
      for (let i = 0; ; i++) {
        const slider = (await this.page.evaluateHandle((nth) => document.querySelectorAll<HTMLInputElement>(".figure input[type=range]")[nth] ?? null, i)).asElement() as ElementHandle<HTMLInputElement> | null;
        if (!slider) break;
        const [low, high] = await slider.evaluate((one) => [one.min, one.max]);
        for (const to of [high, low, high]) await slider.fill(to);
      }
      const option = (await this.page.evaluateHandle(() => document.querySelector<HTMLElement>(".figure [role=group] button"))).asElement();
      if (option) await option.click();
      return false;
    }
    if (figure.kind === "shadow" || figure.kind === "fit") {
      const names: Record<string, string> = figure.kind === "shadow" ? { foot: "The spot on the line", dot: figure.dots[0].t ?? "The arrow", line: "The line" } : { from: "Left end", to: "Right end", dot: figure.dots[figure.dot ?? 0].t ?? "The dot" };
      const acts = (figure.kind === "shadow" ? solveShadow(figure as ShadowBoard) : solveFit(figure as FitBoard))!.flat() as { part: string; to: Spot }[];
      for (const { part, to } of acts) {
        const name = names[part];
        const [x] = await this.spot(name);
        const target: Spot = figure.kind === "fit" ? [x, to[1]] : to;
        if (this.drags) await this.drag(figure as ShadowBoard, name, target);
        else if (part !== "foot") await this.walk(name, target);
        else {
          const { line } = figure as ShadowBoard;
          const steps = (at: Spot) => Math.round((at[0] * line[0] + at[1] * line[1]) / (line[0] ** 2 + line[1] ** 2));
          for (let n = steps(target) - steps(await this.spot(name)); n !== 0; n -= Math.sign(n)) await (await this.tip(name)).press(n > 0 === line[0] > 0 ? "ArrowRight" : "ArrowLeft");
        }
      }
    } else if (figure.kind === "machine") {
      for (const act of solveMachine(figure as never)!.flat() as { do: string; part: string; to: Spot }[]) {
        const name = ({ first: "1st landing spot", second: "2nd landing spot", middle: "middle", arrow: (figure as { arrow?: { t: string } }).arrow?.t } as Record<string, string>)[act.part];
        await (this.drags ? this.drag(figure as never, name, act.to) : this.walk(name, act.to));
      }
    } else if (figure.kind === "board") {
      for (const act of solveBoard(figure as never)!.flat() as { do: string; arrow: number; to: number }[]) await (await this.find({ by: "css", css: "input.dial", nth: act.arrow })).fill(String(act.to));
    } else throw new Error(`the robot can't move a ${figure.kind}`);
    await this.until((state) => state.finished, `the end of "${figure.caption}"`);
    return true;
  }

  async play() {
    const played = { lesson: this.lesson.slug, screens: 0, questions: 0, again: 0, figures: 0, recall: 0 };
    const missed: string[] = [], seen: string[] = [];
    for (let n = 0; ; n++) {
      if (n === MOST_SCREENS) throw new Error("the lesson never ends");
      const now = await this.until((state) => !!state.title && !state.isBusy && !state.verdict, "the next screen");
      if (now.isOver) break;
      played.screens++;
      if (now.question) {
        const { concept } = this.questions.get(now.question)!;
        const isRight = this.mode === "right" || seen.includes(now.question) || missed.some((slug) => this.questions.get(slug)!.concept === concept);
        if (/^(Another question|Once more)/.test(now.intro)) played.again++;
        seen.push(now.question);
        if (!isRight) missed.push(now.question);
        played.questions++;
        await this.look("asks");
        await this.answer(now.question, isRight);
        await this.look("replies");
      } else {
        await this.look("shows");
        if (await this.figure(now.captions)) {
          played.figures++;
          await this.look("done");
        }
      }
      await this.button("Continue");
    }
    await this.look("recap");
    await this.button("Start the checkpoint");
    for (; played.recall < MOST_RECALL; played.recall++) {
      const now = await this.until((state) => (!!state.question && !state.verdict && !state.isBusy) || /^\d+ of \d+ right/.test(state.title), "a recall question");
      if (!now.question) break;
      await this.answer(now.question!, true);
      const isLast = await this.page.evaluate(() => !!(window as unknown as InPage).robot.find({ by: "button", name: "See your result" }));
      await this.button(isLast ? "See your result" : "Next question");
      if (isLast) {
        played.recall++;
        break;
      }
      await this.until((state) => state.question !== now.question, "the next recall question");
    }
    return played;
  }
}
