import { Fragment } from "react";
import Link from "next/link";

export type Near = { name: string; href: string; lesson: string; pathway?: string };

const NODE = "flex min-h-14 flex-col justify-center rounded-ui border-[1.5px] px-3 py-2";

function Lines({ count, out }: { count: number; out: boolean }) {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 48 100" preserveAspectRatio="none" className="hidden h-full w-full md:block">
        {Array.from({ length: count }, (_, i) => {
          const y = ((i + 0.5) / count) * 100;
          return <path key={i} d={out ? `M0 50C24 50 24 ${y} 48 ${y}` : `M0 ${y}C24 ${y} 24 50 48 50`} fill="none" stroke="var(--field)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
        })}
      </svg>
      <span aria-hidden="true" className="ml-6 block h-6 border-l-[1.5px] border-field md:hidden" />
    </>
  );
}

export function IdeaMap({ needs, here, leads }: { needs: Near[]; here: string[]; leads: Near[] }) {
  if (!needs.length && !leads.length) return null;
  const sides = [
    { title: "Builds on", nodes: needs.map((n) => <Neighbour key={n.name} {...n} />) },
    { title: "This lesson", nodes: here.map((name) => <span key={name} className={`${NODE} border-accent-edge bg-accent font-semibold text-on-accent`}>{name}</span>) },
    { title: "Leads to", nodes: leads.map((n) => <Neighbour key={n.name} {...n} />) },
  ].filter((s) => s.nodes.length);
  return (
    <section aria-label="Where this fits">
      <h2 className="text-heading">Where this fits</h2>
      <div className={`mt-4 md:grid md:grid-rows-[auto_1fr] ${sides.length === 3 ? "md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)_48px_minmax(0,1fr)]" : "md:max-w-[640px] md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)]"}`}>
        {sides.map((s, i) => (
          <Fragment key={s.title}>
            {i > 0 && (
              <div className="md:row-start-2" style={{ gridColumn: i * 2 }}>
                <Lines count={(s.title === "This lesson" ? needs : leads).length} out={s.title !== "This lesson"} />
              </div>
            )}
            <div className="md:row-span-2 md:grid md:grid-rows-subgrid" style={{ gridColumn: i * 2 + 1 }}>
              <h3 className="mb-2 text-small text-text-2">{s.title}</h3>
              <ul className={`grid gap-2 ${s.title === "This lesson" ? "content-center" : "auto-rows-fr"}`}>
                {s.nodes.map((n) => (
                  <li key={n.key} className="grid items-center">{n}</li>
                ))}
              </ul>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

const Neighbour = ({ name, href, lesson, pathway }: Near) => (
  <Link href={href} className={`${NODE} border-field bg-surface hover:bg-surface-2`}>
    <span className="font-semibold">{name}</span>
    <span className="text-small text-text-2">
      <span className="sr-only">, in the lesson </span>
      {lesson}
    </span>
    {pathway && <span className="text-small text-text-2">In {pathway}</span>}
  </Link>
);
