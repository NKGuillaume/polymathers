import { safeUrl } from "./Prose";

export type Source = { title: string; authors: string[] | null; license: string; url: string | null; attribution: string | null };

const LICENSE: Record<string, string> = {
  "public-domain": "Public domain",
  "cc-by": "CC BY",
  "cc-by-sa": "CC BY-SA",
  "cc-by-nc": "CC BY-NC",
  "cc-by-nc-sa": "CC BY-NC-SA",
};

/** The attribution the open licenses require: title, authors, license and a link to the original. */
export function SourceFooter({ source, className = "mt-12 border-t border-line pt-4" }: { source: Source; className?: string }) {
  const url = source.url && safeUrl(source.url);
  return (
    <footer className={`wrap-anywhere text-small text-text-2 ${className}`}>
      <p>
        <cite className="not-italic">{source.title}</cite>
        {source.authors?.length ? `, by ${source.authors.join(", ")}` : ""}. License: {LICENSE[source.license] ?? source.license}.
        {url && (
          <>
            {" "}
            <a href={url} className="underline">
              Read the original
            </a>
          </>
        )}
      </p>
      {source.attribution && <p className="mt-2">{source.attribution}</p>}
    </footer>
  );
}
