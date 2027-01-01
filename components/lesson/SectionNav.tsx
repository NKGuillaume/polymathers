import { shownLocator } from "@/lib/content/locator";

export type SectionMeta = { key: string; title: string; locator: string };

export function SectionNav({
  sections,
  current,
  reached,
  objectives,
  onNavigate,
}: {
  sections: SectionMeta[];
  current: number;
  reached: number;
  objectives: string[];
  onNavigate: (key: string) => void;
}) {
  return (
    <nav aria-label="Lesson sections">
      <h2 className="mb-2 px-2 text-title">Sections</h2>
      <div className="mx-2 mb-4">
        <p className="text-small text-text-2">Section {current + 1} of {sections.length}</p>
        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-text" style={{ width: `${100 * (current + 1) / sections.length}%` }} />
        </div>
      </div>
      <ol className="grid gap-1">
        {sections.map((s, i) => {
          const here = i === current;
          const done = !here && i <= reached;
          return (
            <li key={s.key}>
              <a
                href={`#s-${s.key}`}
                aria-current={here ? "step" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(s.key);
                }}
                className={`grid min-h-11 grid-cols-[14px_1fr] items-start gap-3 rounded-ui p-2 text-small hover:bg-surface-2 ${here ? "bg-accent-soft font-semibold" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 size-3.5 rounded-full border-[1.5px] ${here ? "border-accent-edge bg-accent" : done ? "border-text bg-text" : "border-field"}`}
                />
                <span>
                  {shownLocator(s.locator) && <span className="block text-label font-normal text-text-2">{shownLocator(s.locator)}</span>}
                  {s.title}
                  <span className="sr-only">{here ? ", you are here" : done ? ", read" : ""}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      {objectives.length > 0 && (
        <>
          <h2 className="mt-8 mb-2 px-2 text-title">By the end you can</h2>
          <ul className="grid list-disc gap-2 pr-2 pl-8 text-small text-text-2">
            {objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </>
      )}
    </nav>
  );
}
