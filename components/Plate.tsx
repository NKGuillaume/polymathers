import { hasSubjectArt, SubjectGlyph } from "./SubjectArt";

function NeutralArt({ review }: { review: boolean }) {
  return (
    <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="3" className="size-full">
      {review ? (
        <>
          <path d="M20 20v82h122" />
          <path d="M22 28C28 62 38 76 52 82V28C64 56 80 64 98 66V28C110 40 126 44 142 46" strokeWidth="5" />
          {[52, 98].map((x) => <circle key={x} cx={x} cy="28" r="7" fill="currentColor" stroke="none" />)}
        </>
      ) : (
        <path d="M24 84h20v16H24zM48 68h20v32H48zM72 52h20v48H72zM96 36h20v64H96zM120 20h20v80h-20z" fill="currentColor" stroke="none" />
      )}
    </svg>
  );
}

export function Plate({ slug, subject, done = 0, total = 1, showNewStrip = false, className = "" }: { slug: string; subject?: string; done?: number; total?: number; showNewStrip?: boolean; className?: string }) {
  const known = hasSubjectArt(subject);
  const completed = Math.min(done, total);
  const showProgress = completed > 0;
  return (
    <span
      aria-hidden="true"
      className={`relative block overflow-hidden rounded-ui ${known ? "subject-tile" : "plate"} ${className}`}
      style={known ? { backgroundColor: `var(--subject-${subject})`, colorScheme: "light" } : undefined}
    >
      <span className={`absolute inset-0 ${showProgress ? "bottom-[8%]" : ""}`}>
        {known ? <SubjectGlyph subject={subject} /> : <NeutralArt review={slug === "review"} />}
      </span>
      {showProgress && (
        <span className={`absolute inset-x-[10%] bottom-[7%] h-[4%] max-h-2 min-h-1 overflow-hidden rounded-full ${known ? "bg-surface/30 text-surface" : "bg-field text-text"}`}>
          <span className={`plate-ink absolute inset-0 rounded-full bg-current ${showNewStrip ? "animate-ink" : ""}`} style={{ "--left": `${100 - 100 * completed / total}%`, "--was": `${100 - 100 * (completed - 1) / total}%` } as React.CSSProperties} />
        </span>
      )}
    </span>
  );
}
