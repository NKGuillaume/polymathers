import "katex/dist/katex.min.css";
import Markdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import type { Level, Section } from "@/lib/content/schema";
import { LevelSwitch } from "./LevelSwitch";

// Lesson markdown is a trust boundary: raw HTML is dropped (skipHtml, no rehype-raw) and only http(s) URLs survive.
export const safeUrl = (url: string) => (/^https?:\/\//i.test(url) ? url : null);

// react-markdown passes its hast node as a prop; it must not reach the DOM
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const dom = <T extends { node?: unknown }>({ node, ...props }: T) => props;

// the book writes \mbox{...}, which KaTeX 0.19 renders as an error; it means \text{...}
// errors in the text colour (DESIGN: never red); maxSize caps model-written \rule and sizes at 20em
const KATEX = { output: "htmlAndMathml", macros: { "\\mbox": "\\text{#1}" }, errorColor: "currentColor", maxSize: 20 } as const;

const components: Components = {
  // display maths scrolls sideways inside its own focusable region, never the page
  span: (p) => {
    const { className, ...props } = dom(p);
    return className?.split(" ").includes("katex-display") ? (
      <div role="region" tabIndex={0} aria-label="Equation" className="math-region">
        <span className={className} {...props} />
      </div>
    ) : (
      <span className={className} {...props} />
    );
  },
  table: (p) => (
    <div role="region" tabIndex={0} aria-label="Table" className="overflow-x-auto">
      <table {...dom(p)} />
    </div>
  ),
  // figures stay hotlinked from the source; a missing figure falls back to its alt text
  img: ({ src, alt }) =>
    typeof src === "string" && src ? (
      // eslint-disable-next-line @next/next/no-img-element -- remote book figures of unknown size, not next/image
      <img src={src} alt={alt ?? ""} loading="lazy" />
    ) : (
      <>{alt}</>
    ),
};

/** Lesson-safe markdown with maths: the reading, exercise prompts and tutor answers. */
export function Prose({ markdown, className = "", images = true }: { markdown: string; className?: string; images?: boolean }) {
  return (
    <div className={`reading ${className}`}>
      <Markdown
        skipHtml
        // model-written markdown gets no images: a remote image URL would load (and could carry data) without a click
        disallowedElements={images ? undefined : ["img"]}
        urlTransform={safeUrl}
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, KATEX]]}
        components={components}
      >
        {markdown}
      </Markdown>
    </div>
  );
}

/** A short label on one line: a token, an option in a task, a line of an argument. */
export function Inline({ markdown }: { markdown: string }) {
  return (
    <span className="reading [font-size:inherit] [line-height:inherit]">
      <Markdown skipHtml allowedElements={["p", "span", "em", "strong", "code"]} unwrapDisallowed remarkPlugins={[remarkMath]} rehypePlugins={[[rehypeKatex, KATEX]]} components={{ p: ({ children }) => <>{children}</> }}>
        {markdown}
      </Markdown>
    </span>
  );
}

/** `levels` maps a concept slug to the explanation that fits the learner now. */
export function Reading({ sections, levels = {} }: { sections: Section[]; levels?: Record<string, Level> }) {
  return sections.map((s) => (
    <section key={s.key} id={`s-${s.key}`} data-section={s.key} aria-labelledby={`h-${s.key}`} className="mt-12 scroll-mt-20 first:mt-0 md:scroll-mt-4">
      <div className="mb-4 flex items-start justify-between gap-4 border-t-2 border-text pt-3">
        <h2 id={`h-${s.key}`} tabIndex={-1} className="text-heading">
          <span className="mb-1 block text-small font-semibold tracking-normal text-text-2">{s.locator}</span>
          {s.title}
        </h2>
        <button
          type="button"
          data-ask={s.key}
          className="relative inline-flex min-h-9 shrink-0 items-center gap-2 rounded-ui border-[1.5px] border-line px-3 text-label font-semibold text-text-2 before:absolute before:-inset-1 hover:border-field hover:text-text"
        >
          <ChatCircleTextIcon size={16} aria-hidden="true" />
          Ask<span className="sr-only"> about {s.title}</span>
        </button>
      </div>
      {s.levels ? (
        <LevelSwitch
          start={levels[s.concept ?? ""] ?? "beginner"}
          title={s.title}
          versions={{
            beginner: <Prose markdown={s.levels.beginner ?? s.markdown} />,
            intermediate: <Prose markdown={s.markdown} />,
            advanced: <Prose markdown={s.levels.advanced ?? s.markdown} />,
          }}
        />
      ) : (
        <Prose markdown={s.markdown} />
      )}
    </section>
  ));
}
