import "katex/dist/katex.min.css";
import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { Term } from "./Term";

export const safeUrl = (url: string) => (/^https?:\/\//i.test(url) ? url : null);
const IN_APP = /^\/pathways\/[a-z0-9-]+$/;
export type Terms = Record<string, { name: string; definition: string | null; href?: string; lesson?: string }>;
const termOf = (url: string | undefined, terms: Terms) => {
  const slug = /^concept:([a-z0-9-]+)$/.exec(url ?? "")?.[1];
  return slug && Object.hasOwn(terms, slug) && terms[slug].definition ? terms[slug] : null;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const dom = <T extends { node?: unknown }>({ node, ...props }: T) => props;

const KATEX = { output: "htmlAndMathml", macros: { "\\mbox": "\\text{#1}" }, errorColor: "currentColor", maxSize: 20 } as const;

const components: Components = {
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
  pre: (p) => <pre tabIndex={0} {...dom(p)} />,
  img: ({ src, alt }) =>
    typeof src === "string" && src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt ?? ""} loading="lazy" />
    ) : (
      <>{alt}</>
    ),
};

export function Prose({ markdown, className = "", images = true, terms = {} }: { markdown: string; className?: string; images?: boolean; terms?: Terms }) {
  return (
    <div className={`reading ${className}`}>
      <Markdown
        skipHtml
        disallowedElements={images ? undefined : ["img"]}
        urlTransform={(url, key) => (key === "href" && (termOf(url, terms) || IN_APP.test(url)) ? url : safeUrl(url))}
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, KATEX]]}
        components={{
          ...components,
          a: (p) => {
            const { href, children, ...props } = dom(p);
            const term = termOf(href, terms);
            if (term) return <Term name={term.name} definition={<Inline markdown={term.definition!} />} href={term.href} lesson={term.lesson}>{children}</Term>;
            if (href && IN_APP.test(href)) return <Link href={href}>{children}</Link>;
            return href ? <a href={href} {...props}>{children}</a> : <>{children}</>;
          },
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}

const LINE_ONLY = { disable: { null: ["blockQuote", "codeFenced", "codeIndented", "definition", "headingAtx", "htmlFlow", "list", "setextUnderline", "thematicBreak"] } };
function oneLine(this: { data: () => unknown }) {
  const data = this.data() as { micromarkExtensions?: unknown[] };
  (data.micromarkExtensions ??= []).push(LINE_ONLY);
}

export function Inline({ markdown }: { markdown: string }) {
  return (
    <span className="reading [font-size:inherit] [line-height:inherit] [overflow-wrap:inherit]">
      <Markdown skipHtml allowedElements={["p", "span", "em", "strong", "code", "svg", "path"]} unwrapDisallowed remarkPlugins={[remarkMath, oneLine]} rehypePlugins={[[rehypeKatex, KATEX]]} components={{ p: ({ children }) => <>{children}</> }}>
        {markdown}
      </Markdown>
    </span>
  );
}
