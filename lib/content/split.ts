import TurndownService from "turndown";

// Converts a rendered PreTeXt book page (Active Calculus: https://activecalculus.org/single2e/) into lesson markdown.
// Only text inside <section class="section"> is kept, so page chrome outside it never leaks in.
export type BookPart = { title: string; locator: string; markdown: string };

const OMITTED = "_Interactive exercise omitted; see the original section._";
const INTERACTIVE = ".exercise-wrapper, [class*='sagecell'], iframe"; // WeBWorK, Sage, embedded apps
const STRIP = [
  "nav, header, footer, script, style, form, button, dialog, summary",
  ".autopermalink, .workspace, .print-links, .print-preview-header, .ptx-content-footer, .ptx-page-footer, .icon",
  "details.hint, details.answer, details.solution", // answer knowls (a worked Example's solution is kept, see below)
].join(", ");
// a worked Example's solution is part of the reading; solutions to Activities and Exercises would spoil the practice
const isExampleSolution = (n: Element) => n.matches("details.solution") && !!n.closest("article.example-like");

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
const isSection = (n: Element | null | undefined) => n?.nodeName === "SECTION" && n.classList.contains("section");

export function splitBook(html: string, shape: "section" | "chapter", base = ""): BookPart[] {
  const parts: BookPart[] = [];
  // only http(s) URLs survive: javascript:, data: and unresolvable URLs give null
  const abs = (u: string) => {
    try {
      const url = new URL(u, base || undefined);
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
    } catch {
      return null;
    }
  };
  const num = (el: Element | null | undefined) => el?.querySelector(".codenumber")?.textContent?.trim() ?? "";
  const locator = (n: string) => `Ch ${n.split(".")[0]} §${n}`;
  const td = new TurndownService({
    headingStyle: "atx", bulletListMarker: "-", emDelimiter: "_",
    // a fill-in blank is an empty span, which turndown would drop
    blankReplacement: (_c, n) => (n.classList?.contains("fillin") ? `\\_\\_\\_\\_\\_${/^[\w\\]/.test(n.nextSibling?.textContent ?? "") ? " " : ""}` : (n as unknown as { isBlock: boolean }).isBlock ? "\n\n" : ""),
  });
  // page text like "&lt;script&gt;" must stay text, never become a tag; rule output (math) is not escaped
  const esc = td.escape.bind(td);
  td.escape = (s) => esc(s).replace(/</g, "\\<");
  const inline = (el: HTMLElement) => td.turndown(el).replace(/\s+/g, " ").trim();

  td.addRule("math", {
    filter: (n) => n.classList.contains("process-math"),
    replacement: (_c, n) => {
      const tex = (n.textContent ?? "").replace(/\\amp\b/g, "&");
      if (n.nodeName !== "DIV") return `$${tex.replace(/^\s*\\\(|\\\)\s*$/g, "").replace(/\s+/g, " ").trim()}$`;
      const body = tex
        .replace(/\\(begin|end)\{equation\*?\}/g, "")
        .replace(/\\(begin|end)\{align\*?\}/g, "\\$1{aligned}")
        .replace(/\\\\\s*/g, "\\\\\n")
        .trim();
      return `\n\n$$\n${body}\n$$\n\n`;
    },
  });
  td.addRule("image", {
    filter: "img",
    replacement: (_c, n) => {
      const alt = (n.getAttribute("alt") ?? "").replace(/\s+/g, " ").replace(/[[\]<]/g, "\\$&");
      const src = abs(n.getAttribute("src") ?? "");
      return src ? `![${alt}](${src})` : alt;
    },
  });
  td.addRule("imageDescription", {
    filter: (n) => n.nodeName === "DETAILS" && n.classList.contains("image-description"),
    replacement: (c) => `\n\n_Image description:_ ${c.trim()}\n\n`,
  });
  td.addRule("footnote", {
    filter: (n) => n.classList.contains("ptx-footnote__contents"),
    replacement: (c) => ` (Footnote: ${c.replace(/\s+/g, " ").trim()})`,
  });
  td.addRule("link", {
    filter: (n) => n.nodeName === "A" && n.hasAttribute("href"),
    // in-book cross-references read as plain text
    replacement: (c, n) => {
      const href = abs(n.getAttribute("href")!);
      return n.classList.contains("xref") || !c.trim() || !href ? c : `[${c}](${href})`;
    },
  });
  // the book letters lists (a), (b)… and its text refers back to them; markdown ordered lists only number,
  // so a lettered item becomes a bullet with its letter (indentation as turndown's own listItem rule)
  td.addRule("letteredItem", {
    filter: (n) => n.nodeName === "LI" && !!n.parentElement?.matches("ol.lower-alpha, ol.upper-alpha"),
    replacement: (c, n) => {
      const ol = n.parentElement!;
      const letter = String.fromCharCode(97 + Array.prototype.indexOf.call(ol.children, n));
      const body = c.replace(/^\n+|\n+$/g, "") + (/\n$/.test(c) ? "\n" : "");
      const label = ol.classList.contains("upper-alpha") ? letter.toUpperCase() : letter;
      return `-   (${label}) ${body.replace(/\n/g, "\n    ")}${n.nextSibling ? "\n" : ""}`;
    },
  });
  td.addRule("table", { filter: "table", replacement: (c) => `\n\n${c.trim()}\n\n` });
  td.addRule("row", {
    filter: "tr",
    replacement: (c, n) =>
      `\n${c}` + (n.closest("table")?.querySelector("tr") === n ? `\n|${" --- |".repeat(n.children.length)}` : ""),
  });
  td.addRule("cell", {
    filter: ["td", "th"],
    replacement: (c, n) => `${n.previousElementSibling ? " " : "| "}${c.replace(/\s+/g, " ").trim().replace(/\|/g, "\\|")} |`,
  });
  td.addRule("heading", {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    replacement: (c, n) => {
      const parent = n.parentElement;
      if (isSection(parent)) return ""; // the part's own title, read by the section rule
      if (isSection(parent?.parentElement)) {
        const title = inline((n.querySelector(".title") as HTMLElement | null) ?? n);
        const number = num(n) || num(parent!.parentElement!.querySelector("h1"));
        // the number goes inside an HTML comment, so it must not be able to close it
        if (!/^\d+(\.\d+)+$/.test(number)) throw new Error(`book subsection "${title}" has a bad codenumber`);
        return `\n\n## ${title} {#${slugify(title)}}\n<!-- locator: ${locator(number)} -->\n\n`;
      }
      const t = c.replace(/\s+/g, " ").trim();
      return t ? `\n\n${"#".repeat(Math.max(3, Number(n.nodeName[1])))} ${t}\n\n` : "";
    },
  });
  td.addRule("section", {
    filter: (n) => isSection(n),
    replacement: (c, n) => {
      const h = n.querySelector("h1") as HTMLElement | null;
      const number = num(h);
      if (!h || !/^\d+\.\d+$/.test(number)) throw new Error(`book section "${n.id}" has no N.N section number`);
      parts.push({ title: inline((h.querySelector(".title") as HTMLElement | null) ?? h), locator: locator(number), markdown: c });
      return "";
    },
  });
  td.addRule("interactive", {
    filter: (n) => n.matches(INTERACTIVE) || (n.nodeName === "ARTICLE" && !!n.querySelector(INTERACTIVE)),
    replacement: () => `\n\n${OMITTED}\n\n`,
  });
  td.addRule("exampleSolution", { filter: isExampleSolution, replacement: (c) => `\n\n**Solution.**\n\n${c.trim()}\n\n` });
  // added last: wins over every other rule
  td.addRule("strip", { filter: (n) => n.matches(STRIP) && !isExampleSolution(n), replacement: () => "" });

  td.turndown(html);

  let out = parts;
  if (shape === "chapter") {
    // shortcut: titles a chapter "Chapter N"; read the chapter page's own title if chapter shape is ever used
    const byCh = new Map<string, BookPart>();
    for (const p of parts) {
      const ch = p.locator.split(" ")[1];
      const cur = byCh.get(ch);
      if (cur) cur.markdown += `\n\n${p.markdown}`;
      else byCh.set(ch, { title: `Chapter ${ch}`, locator: `Ch ${ch}`, markdown: p.markdown });
    }
    out = [...byCh.values()];
  }
  return out.map((p) => ({ ...p, markdown: tidy(p.markdown) }));
}

function tidy(md: string): string {
  const seen = new Map<string, number>();
  return md
    .replace(new RegExp(`(${OMITTED.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*)+`, "g"), `${OMITTED}\n\n`)
    .replace(/^(## .* \{#)([a-z0-9-]+)\}$/gm, (_m, head: string, key: string) => {
      const n = (seen.get(key) ?? 0) + 1;
      seen.set(key, n);
      return `${head}${n > 1 ? `${key}-${n}` : key}}`;
    })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
