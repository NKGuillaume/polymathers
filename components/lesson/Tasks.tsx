import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";

const LAYER = "[grid-area:1/1]";

export const Fact = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <p className="flex items-baseline justify-between gap-4 border-b border-line py-2 last:border-0">
    <span className="text-small text-text-2">{name}</span>
    <span className="text-right font-semibold tabular-nums">{children}</span>
  </p>
);

export function Tasks({ caption, tasks, done }: { caption: string; tasks: { t: string; done: string }[]; done: number }) {
  const says = (at: number) => (
    <>
      {at === 0 && <p className="mb-1 text-small text-text-2">{caption}</p>}
      {at > 0 && (
        <p className="flex items-start gap-2 text-small">
          <CheckIcon size={20} weight="bold" aria-hidden="true" className="shrink-0 text-good" />
          <span>{tasks[at - 1].done}</span>
        </p>
      )}
      {at < tasks.length ? <p className={`font-semibold ${at ? "mt-2" : ""}`}>{tasks[at].t}</p> : <p className="mt-2 font-semibold">That’s all of it. Play on, or continue.</p>}
    </>
  );
  return (
    <div className="mb-4 grid text-ui">
      {[...tasks, null].map((_, i) => <div key={i} aria-hidden="true" className={`${LAYER} invisible`}>{says(i)}</div>)}
      <div role="status" className={`${LAYER} self-end`}>{says(done)}</div>
    </div>
  );
}
