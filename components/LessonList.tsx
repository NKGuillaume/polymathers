import { unitRow } from "@/lib/unit-route";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { RowLink } from "@/components/ui/Pending";
import type { MasteryLevel } from "@/lib/pks/level";

export type Lesson = { id: string; slug: string; title: string; position: number; sections: { concept?: string }[]; lesson_concepts: { concepts: { slug: string; name: string } | null }[] };
const taughtIdeas = (l: Lesson) => {
  const place = (slug: string) => l.sections.findIndex((s) => s.concept === slug);
  return l.lesson_concepts.flatMap((c) => c.concepts ?? []).sort((a, b) => place(a.slug) - place(b.slug));
};

export function LessonList({ lessons, done, levels, next, groups }: { lessons: Lesson[]; done: Set<string>; levels: Map<string, MasteryLevel>; next?: Lesson; groups?: { title: string; lessons: Lesson[] }[] | null }) {
  const planned = groups && lessons.some((lesson) => lesson.slug.endsWith("-checkpoint-1") && unitRow(lesson.slug));
  const open = next ?? lessons.find((l) => !done.has(l.id)) ?? lessons[0];
  const row = (l: Lesson, i: number, list: Lesson[]) => {
    const route = planned && unitRow(l.slug);
    const isDone = done.has(l.id);
    const here = l === next;
    const level = levels.get(l.id);
    const showsLevel = level && level !== "New";
    return (
      <li key={l.id} className="relative">
        {i < list.length - 1 && <span aria-hidden="true" className={`pointer-events-none absolute top-12 -bottom-3 left-[29px] z-1 w-0.5 ${isDone ? "bg-text" : "bg-line"}`} />}
        <RowLink href={`/lesson/${l.slug}`} className={`flex min-h-14 items-start gap-4 px-3 py-3 ${here ? "bg-accent-soft" : ""}`}>
          <span
            className={`relative z-2 grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] text-small font-bold tabular-nums ${
              isDone ? "border-text bg-text text-ground" : here ? "border-accent-edge bg-accent text-on-accent" : "border-field bg-ground text-text-2"
            }`}
          >
            {route ? route.label : l.position}
          </span>
          <span className="flex min-w-0 flex-1 flex-col pt-1 wrap-anywhere sm:flex-row sm:gap-4">
            <span className="min-w-0 flex-1">
              <span className="block text-title">{l.title}{route && route.starred && <span role="img" aria-label="Short route" className="ml-2 text-accent-edge">★</span>}</span>
              {!route && <span className="mt-0.5 block text-small text-text-2">{taughtIdeas(l).map((c) => c.name).join(", ")}</span>}
            </span>
            {(isDone || showsLevel) && (
              <span className="shrink-0 pt-1 text-label text-text-2">
                {showsLevel ? (
                  <>
                    <span className="sr-only">{isDone ? "Done, your level: " : "Your level: "}</span>
                    {level}
                  </>
                ) : (
                  "Done"
                )}
              </span>
            )}
          </span>
        </RowLink>
      </li>
    );
  };

  if (!groups) return <ol className="-mx-3 mt-3">{lessons.map(row)}</ol>;
  return (
    <div className="mt-4 border-t border-line">
      {groups.map((part, i) => {
        const finished = part.lessons.filter((l) => done.has(l.id)).length;
        const { length } = part.lessons;
        return (
          <details key={planned ? part.title.replace(/^Unit \d+\. /, "") : part.title} open={part.lessons.includes(open)} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 rounded-ui px-3 py-3 select-none hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="w-6 shrink-0 text-center text-heading text-text-2 tabular-nums">
                {planned && length === 1 ? "⚑" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-title">{planned ? part.title.replace(/^Unit \d+\. /, "") : part.title}</span>
                <span className="mt-0.5 block text-small text-text-2">
                  {planned ? (length === 1 ? "Final challenge" : `${length - 2} lessons, incident and checkpoint`) : length === 1 ? `Lesson ${part.lessons[0].position}` : part.lessons[length - 1].position - part.lessons[0].position + 1 === length ? `Lessons ${part.lessons[0].position} to ${part.lessons[length - 1].position}` : `${length} lessons`}
                  {finished > 0 && `, ${finished === length ? "all" : finished} done`}
                </span>
              </span>
              <span aria-hidden="true" className="hidden gap-1 sm:flex">
                {part.lessons.map((l) => (
                  <span key={l.id} className={`h-2.5 w-2.5 rounded-full border-[1.5px] ${done.has(l.id) ? "border-text bg-text" : l === next ? "border-accent-edge bg-accent" : "border-field"}`} />
                ))}
              </span>
              <CaretDownIcon size={20} aria-hidden="true" className="shrink-0 transition-transform duration-(--duration) ease-out group-open:rotate-180" />
            </summary>
            <ol className="pt-1 pb-5">{part.lessons.map(row)}</ol>
          </details>
        );
      })}
    </div>
  );
}
