import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import tailwind from "@tailwindcss/postcss";
import postcss from "postcss";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import YAML from "yaml";
require.extensions[".css"] = () => {};

async function main() {
  const { FigureSchema } = await import("../../lib/content/figure");
  const { Figure } = await import("../../components/lesson/Figure");
  const at = process.argv.indexOf("--out");
  const out = process.argv[at + 1];
  const files = process.argv.slice(2, at);
  if (at < 0 || !out || !files.length) throw new Error("usage: figures.cts <figures.yaml ...> --out <dir>");
  fs.mkdirSync(out, { recursive: true });
  const css = (await postcss([tailwind()]).process(fs.readFileSync("app/globals.css", "utf8"), { from: path.resolve("app/globals.css") })).css;
  const katex = fs.readFileSync("node_modules/katex/dist/katex.min.css", "utf8");
  const image = (html: string) => html.replace(/src="(\/figures\/[^"]+)"/g, (_, s) => `src="data:image/${s.endsWith("png") ? "png" : s.endsWith("webp") ? "webp" : "jpeg"};base64,${fs.readFileSync(`public${s}`).toString("base64")}"`);
  let bad = 0;
  const browser = await chromium.launch();
  for (const file of files) {
    const name = path.basename(file, ".yaml");
    const all = Object.entries(YAML.parse(fs.readFileSync(file, "utf8")) as Record<string, unknown>);
    const html: string[] = [];
    for (const [slug, raw] of all.flatMap(([k, v]) => (Array.isArray(v) ? v.map((x, i) => [`${k}${i ? `-${i + 1}` : ""}`, x] as const) : [[k, v] as const]))) {
      const r = FigureSchema.safeParse(raw);
      if (!r.success) { bad++; console.log(`${name}/${slug}: ${r.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`); continue; }
      const { data } = r;
      const drawn = data.kind === "explore" ? data.frames.map((x, start) => [`${slug} at ${x.t}`, { ...data, start }] as const) : [[slug, data] as const];
      for (const [name, figure] of drawn) {
        const f = renderToStaticMarkup(h(Figure, { figure }), { identifierPrefix: `sheet${html.length}` });
        html.push(`<div data-slug="${name.replace(/[&"<]/g, " ")}" style="width:326px"><p style="font-size:12px">${name.replace(/[&"<]/g, " ")}</p>${image(f).replaceAll('loading="lazy"', "")}</div>`);
      }
    }
    await Promise.all(([["light", 326], ["dark", 420], ["light", 288]] as const).map(async ([theme, width]) => {
      const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1 });
      await page.setContent(`<html data-theme="${theme}"><style>${css}${katex}:root{--font-schibsted:"Schibsted Grotesk"}</style><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..900" rel="stylesheet"><body style="display:grid;grid-template-columns:repeat(auto-fill,${width}px);gap:36px 40px;padding:20px;align-items:start">${html.join("").replaceAll("width:326px", `width:${width}px`)}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.evaluate("window.__name = (f) => f");
      const found = await page.evaluate(() => {
        const res: string[] = [];
        const shown = (e: Element) => getComputedStyle(e).visibility !== "hidden";
        for (const d of document.querySelectorAll<HTMLElement>("[data-slug]")) {
          const say = (m: string) => res.push(`${d.dataset.slug}: ${m}`);
          const box = d.getBoundingClientRect();
          for (const e of d.querySelectorAll<HTMLElement>("figure *")) if (!(e instanceof SVGElement) && shown(e) && !e.closest(".katex, .sr-only") && (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline")) say(`text too wide: "${e.textContent!.slice(0, 40)}"`);
          const texts = [...d.querySelectorAll<SVGTextElement>("svg text")].filter(shown).map((e) => ({ s: e.textContent!, r: e.getBoundingClientRect() })).filter((x) => x.s);
          texts.forEach(({ s, r }, i) => {
            if (r.left < box.left - 1 || r.right > box.right + 1) say(`outside the figure: "${s}"`);
            for (const o of texts.slice(i + 1)) if (Math.min(r.right, o.r.right) - Math.max(r.left, o.r.left) > 2 && Math.min(r.bottom, o.r.bottom) - Math.max(r.top, o.r.top) > 4) say(`"${s}" runs into "${o.s}"`);
          });
          for (const c of [...d.querySelectorAll("svg circle")].filter(shown)) {
            const r = c.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
            if (r.width < 13) for (const { s, r: b } of texts) if (x > b.left && x < b.right && y > b.top + 3 && y < b.bottom - 3) say(`"${s}" hides a dot`);
          }
          const boxes = [...d.querySelectorAll<SVGElement>("svg rect:not([data-gap])")].filter(shown).map((e) => e.getBoundingClientRect());
          boxes.forEach((r, i) => { for (const o of boxes.slice(i + 1)) if (Math.min(r.right, o.right) - Math.max(r.left, o.left) > 2 && Math.min(r.bottom, o.bottom) - Math.max(r.top, o.top) > 2) say("two boxes overlap"); });
          for (const { s, r } of texts) for (const b of boxes) {
            const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
            const over = Math.min(r.right, b.right) - Math.max(r.left, b.left) > 3 && Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > 4;
            if (over && (cx < b.left || cx > b.right || cy < b.top || cy > b.bottom || r.left < b.left || r.right > b.right)) say(`"${s}" crosses the edge of a box`);
          }
        }
        return [...new Set(res)];
      });
      for (const m of found) { bad++; console.log(`${name}/${m} (${width}px)`); }
      if (width !== 288) await page.screenshot({ path: path.join(out, `${name}-${theme}.png`), fullPage: true });
      await page.close();
    }));
    console.log(`${name}: ${html.length} drawings for ${all.length} ideas`);
  }
  await browser.close();
  console.log(bad ? `${bad} problems` : "no problems");
  process.exit(bad ? 1 : 0);
}
void main();
