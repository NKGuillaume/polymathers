"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CornersOutIcon } from "@phosphor-icons/react/dist/ssr/CornersOut";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { conceptHistory, type History } from "@/app/(app)/concepts/actions";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import { shownNodes, tiesOf, type EdgeKind, type Graph, type GraphNode, type Status } from "@/lib/concept-graph";
import type { ConceptInfo, PathwayInfo } from "@/lib/concepts";
import { GraphView } from "./view";

type Props = {
  graph: Graph;
  pathways: PathwayInfo[];
  info: Record<string, ConceptInfo>;
  enrolled: string[];
  status: Record<string, Status>;
  ready: string[];
  weak: string[];
  review: Record<string, string>;
  start: { view: string; at: string | null };
};

const STATUS: Record<Status, string> = { new: "New", progress: "In progress", mastered: "Mastered", due: "Due for review" };
const EDGES: Record<EdgeKind, string> = { needs: "Builds on", applies: "Applies elsewhere", part: "Belongs to" };
const INKS = ["text", "surface", "field", "focus"];
const SELECT = `${INPUT} min-h-11 cursor-pointer py-2 text-small`;
const ICON = "grid size-11 place-items-center rounded-ui border-[1.5px] border-field bg-surface hover:bg-surface-2";

export function Mark({ status, tone }: { status: Status; tone?: string }) {
  const colour = tone ? `var(--subject-${tone}, var(--text))` : "var(--text)";
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0">
      <circle cx="10" cy="10" r="5.5" fill={status === "mastered" ? colour : "var(--surface)"} />
      {(status === "progress" || status === "due") && <path d="M10 15.5A5.5 5.5 0 0 1 10 4.5Z" fill={colour} />}
      <circle cx="10" cy="10" r="5.5" fill="none" stroke={colour} strokeWidth="1.75" />
      {status === "due" && <circle cx="10" cy="10" r="8.75" fill="none" stroke="var(--text)" strokeWidth="1.75" />}
    </svg>
  );
}

export function ConceptGraph({ graph, pathways, info, enrolled, status, ready, weak, review, start }: Props) {
  const nodes = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph]);
  const [view, setView] = useState(start.view);
  const [selected, setSelected] = useState(() => graph.nodes.find((n) => n.kind === "concept" && n.slug === start.at)?.id ?? null);
  const [subject, setSubject] = useState("");
  const [show, setShow] = useState("");
  const [find, setFind] = useState("");
  const [kinds, setKinds] = useState<EdgeKind[]>(["needs", "applies", "part"]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inks = useRef<HTMLSpanElement>(null);
  const stage = useRef<GraphView | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const wanted = useMemo(() => {
    const inView = view === "all" ? null : new Set(view === "mine" ? enrolled : [view]);
    const set = show === "ready" ? new Set(ready) : show === "weak" ? new Set(weak) : null;
    return (n: GraphNode) =>
      (!inView || n.pathways.some((p) => inView.has(p))) && (!subject || n.subject === subject) && (!show || (set ? set.has(n.id) : (status[n.id] ?? "new") === show));
  }, [view, subject, show, enrolled, ready, weak, status]);
  const list = useMemo(() => {
    const words = find.trim().toLowerCase();
    return graph.nodes.filter((n) => n.kind === "concept" && wanted(n) && n.name.toLowerCase().includes(words)).toSorted((a, b) => a.name.localeCompare(b.name));
  }, [graph, wanted, find]);
  const edges = useMemo(() => graph.edges.filter((e) => kinds.includes(e.kind)), [graph, kinds]);
  const scene = useMemo(() => {
    const shown = shownNodes({ nodes: graph.nodes, edges }, wanted, selected);
    return { nodes: graph.nodes.filter((n) => shown.has(n.id)), edges, status, selected, near: new Set(selected ? tiesOf(selected, edges).map((t) => t.id) : []), choices: `${view} ${subject} ${show}` };
  }, [graph, edges, wanted, selected, status, view, subject, show]);

  useEffect(() => {
    const made = new GraphView(canvas.current!, inks.current!, setSelected);
    stage.current = made;
    return () => made.destroy();
  }, []);
  useEffect(() => stage.current?.show(scene), [scene]);
  const node = selected ? nodes.get(selected)! : null;
  const at = node?.kind === "concept" ? node.slug : null;
  useEffect(() => {
    const query = new URLSearchParams({ ...(view !== "all" && { view }), ...(at && { at }) }).toString();
    history.replaceState(null, "", `/concepts${query && `?${query}`}`);
  }, [view, at]);

  const choose = (id: string | null) => {
    setSelected(id);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>(id ? "h2" : "input")?.focus());
  };
  const subjects = graph.nodes.filter((n) => n.kind === "subject").toSorted((a, b) => a.name.localeCompare(b.name));
  const one = view !== "all" && view !== "mine";
  const mine = pathways.filter((p) => enrolled.includes(p.slug));
  const others = pathways.filter((p) => !enrolled.includes(p.slug));
  const nothingStarted = view === "mine" && !enrolled.length;

  return (
    <div className="flex flex-col px-4 py-6 md:px-8 lg:h-dvh lg:min-h-[640px]">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className="text-display-sm">Concept graph</h1>
        <div role="group" aria-label="View" className="grid w-full grid-cols-2 items-center gap-2 sm:flex sm:w-auto">
          {[["all", "All concepts"], ["mine", "My pathways"]].map(([key, name]) => (
            <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)} className={`${BUTTON} ${GHOST} aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-ground`}>
              {name}
            </button>
          ))}
          <select aria-label="One pathway" value={one ? view : ""} onChange={(e) => setView(e.target.value || "all")} className={`${SELECT} col-span-2 sm:w-56! ${one ? "border-text" : ""}`}>
            <option value="">One pathway</option>
            {[["Started", mine], ["Not started", others]].map(([name, group]) => (group as PathwayInfo[]).length > 0 && (
              <optgroup key={name as string} label={name as string}>
                {(group as PathwayInfo[]).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 items-center gap-x-2 gap-y-1 sm:mt-4 sm:flex sm:flex-wrap sm:gap-x-4 sm:gap-y-2">
        <select aria-label="Show" value={show} onChange={(e) => setShow(e.target.value)} className={`${SELECT} sm:w-52!`}>
          <option value="">Every level</option>
          <option value="ready">What to learn next</option>
          <option value="weak">Needs more practice</option>
          {Object.entries(STATUS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
        <select aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={`${SELECT} sm:w-52!`}>
          <option value="">Every subject</option>
          {subjects.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
        <fieldset className="col-span-2 flex flex-wrap items-center gap-x-4">
          <legend className="sr-only">Lines to draw</legend>
          {(Object.keys(EDGES) as EdgeKind[]).map((kind) => (
            <label key={kind} className="flex min-h-11 cursor-pointer items-center gap-2 text-small">
              <input type="checkbox" checked={kinds.includes(kind)} onChange={() => setKinds((had) => (had.includes(kind) ? had.filter((k) => k !== kind) : [...had, kind]))} className="size-4 accent-text" />
              <svg aria-hidden="true" viewBox="0 0 24 4" className="h-1 w-6">
                <path d="M1 2H23" stroke={kind === "part" ? "var(--line)" : "var(--field)"} strokeWidth="2" strokeDasharray={kind === "applies" ? "5 4" : undefined} />
              </svg>
              {EDGES[kind]}
            </label>
          ))}
        </fieldset>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="relative h-[56dvh] min-h-80 overflow-hidden rounded-[20px] bg-surface lg:h-auto">
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full touch-none select-none" />
          <span ref={inks} hidden>
            {INKS.map((name) => <span key={name} data-ink={name} style={{ color: `var(--${name})` }} />)}
            {subjects.map((s) => <span key={s.slug} data-ink={s.slug} style={{ color: `var(--subject-${s.slug}, var(--text))` }} />)}
          </span>
          <ul className="pointer-events-none absolute top-3 left-3 hidden gap-1 rounded-ui bg-surface/90 p-2 text-label sm:grid">
            {(Object.keys(STATUS) as Status[]).map((s) => <li key={s} className="flex items-center gap-2"><Mark status={s} />{STATUS[s]}</li>)}
          </ul>
          <div className="absolute right-3 bottom-3 grid gap-2">
            <button type="button" aria-label="Zoom in" onClick={() => stage.current?.zoom(1.5)} className={ICON}><PlusIcon size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Zoom out" onClick={() => stage.current?.zoom(1 / 1.5)} className={ICON}><MinusIcon size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Show the whole graph" onClick={() => stage.current?.fit()} className={ICON}><CornersOutIcon size={18} aria-hidden="true" /></button>
          </div>
          {!scene.nodes.length && (
            <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-6 text-center">
              <p>{nothingStarted ? "Start a pathway and its concepts appear here." : "No concept fits these choices."}</p>
              {nothingStarted && <Link href="/pathways" className={`${BUTTON} ${PRIMARY}`}>See the pathways</Link>}
            </div>
          )}
        </div>

        <div ref={panel} className="min-h-0 lg:overflow-y-auto">
          {node ? (
            <Details key={node.id} node={node} nodes={nodes} graph={graph} pathways={pathways} info={info[node.id]} status={status} review={review[node.id]} weak={weak.includes(node.id)} choose={choose} open={(slug) => { setView(slug); choose(null); }} />
          ) : (
            <section aria-labelledby="list">
              <h2 id="list" className="text-title">
                {list.length === 1 ? "1 concept" : `${list.length} concepts`}
              </h2>
              <input type="search" aria-label="Find a concept" placeholder="Find a concept" value={find} onChange={(e) => setFind(e.target.value)} className={`${INPUT} mt-3`} />
              <ul className="mt-2">
                {list.map((n) => (
                  <li key={n.id} className="border-b border-line [contain-intrinsic-size:auto_48px] [content-visibility:auto]">
                    <button type="button" onClick={() => choose(n.id)} className="flex min-h-12 w-full items-center gap-3 rounded-ui px-2 py-2 text-left hover:bg-surface-2">
                      <Mark status={status[n.id] ?? "new"} tone={n.subject} />
                      <span className="min-w-0 flex-1 font-medium">{n.name}</span>
                      <span className="shrink-0 text-label text-text-2">{STATUS[status[n.id] ?? "new"]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

type DetailsProps = {
  node: GraphNode; nodes: Map<string, GraphNode>; graph: Graph; pathways: PathwayInfo[]; info?: ConceptInfo; status: Record<string, Status>;
  review?: string; weak: boolean; choose: (id: string | null) => void; open: (pathway: string) => void;
};

function Details({ node, nodes, graph, pathways, info, status, review, weak, choose, open }: DetailsProps) {
  const [past, setPast] = useState<History | null | "waiting">(node.kind === "concept" && (status[node.id] ?? "new") !== "new" ? "waiting" : null);
  useEffect(() => {
    if (past !== "waiting") return;
    let here = true;
    conceptHistory(node.id).then((h) => here && setPast(h), () => here && setPast(null));
    return () => { here = false; };
  }, [node.id, past]);
  const ties = tiesOf(node.id, graph.edges);
  const inside = pathways.filter((p) => node.pathways.includes(p.slug));
  const concept = node.kind === "concept";
  const mark = status[node.id] ?? "new";
  const groups = [
    { title: "Builds on", ids: ties.filter((t) => t.edge.kind !== "part" && t.edge.to === node.id).map((t) => t.id) },
    { title: "Leads to", ids: ties.filter((t) => t.edge.kind !== "part" && t.edge.from === node.id).map((t) => t.id) },
    { title: node.kind === "subject" ? "Pathways" : "Concepts", ids: concept ? [] : ties.filter((t) => t.edge.from === node.id).map((t) => t.id) },
  ].filter((g) => g.ids.length);
  const weakest = past && past !== "waiting" ? [...past.settings, ...past.abilities].filter((t) => t.right / t.of < 0.7).toSorted((a, b) => a.right / a.of - b.right / b.of)[0] : undefined;

  return (
    <section aria-labelledby="concept" className="pb-6">
      <div className="flex items-start justify-between gap-3">
        <h2 id="concept" tabIndex={-1} className="pt-1.5 text-heading wrap-break-word outline-none">{node.name}</h2>
        <button type="button" aria-label="Back to the list" onClick={() => choose(null)} className={`${ICON} shrink-0`}><XIcon size={18} aria-hidden="true" /></button>
      </div>
      {concept && (
        <p className="mt-2 flex flex-wrap items-center gap-2 text-small">
          <Mark status={mark} tone={node.subject} />
          {STATUS[mark]}
          {review && mark !== "due" && <span className="text-text-2">Review {review}</span>}
        </p>
      )}
      {info?.definition && <p className="mt-3">{info.definition}</p>}
      {concept && info && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/lesson/${info.lessons[0].slug}`} className={`${BUTTON} ${mark === "due" ? GHOST : PRIMARY}`}>{mark === "new" ? "Learn it" : weak ? "Go over the lesson" : "Open the lesson"}</Link>
          {mark === "due" && <Link href="/review" className={`${BUTTON} ${PRIMARY}`}>Review now</Link>}
        </div>
      )}
      {node.kind === "pathway" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/pathways/${node.slug}`} className={`${BUTTON} ${PRIMARY}`}>Open the pathway</Link>
          <button type="button" onClick={() => open(node.slug)} className={`${BUTTON} ${GHOST}`}>Show only this</button>
        </div>
      )}

      {past === "waiting" && <p role="status" className="mt-6 text-small text-text-2">Loading your answers</p>}
      {past && past !== "waiting" && past.last && (
        <div className="mt-6">
          <h3 className="text-title">Your answers</h3>
          {weakest && <p className="mt-1 text-small">Practise this next: <strong>{weakest.name}</strong></p>}
          <dl className="mt-2 text-small">
            {[...past.abilities, ...past.settings].map((t) => (
              <div key={t.name} className="flex justify-between gap-4 border-b border-line py-2">
                <dt>{t.name}</dt>
                <dd className="tabular-nums">{t.right} of {t.of} right</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {groups.map((g) => (
        <div key={g.title} className="mt-6">
          <h3 className="text-title">{g.title}</h3>
          <ul className="mt-1">
            {g.ids.map((id) => {
              const n = nodes.get(id)!;
              return (
                <li key={id}>
                  <button type="button" onClick={() => choose(id)} className="flex min-h-11 w-full items-center gap-3 rounded-ui px-2 py-1.5 text-left text-small hover:bg-surface-2">
                    {n.kind === "concept" ? <><Mark status={status[id] ?? "new"} tone={n.subject} /><span className="sr-only">{STATUS[status[id] ?? "new"]}: </span></> : null}
                    <span className="min-w-0">
                      <span className="font-medium">{n.name}</span>
                      {n.subject !== node.subject && <span className="block text-text-2">{nodes.get(`subject:${n.subject}`)?.name}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {concept && info && (
        <div className="mt-6">
          <h3 className="text-title">{inside.length > 1 ? `Taught in ${inside.length} pathways` : "Taught in"}</h3>
          <ul className="mt-1 grid gap-1">
            {info.lessons.map((l) => {
              const p = pathways.find((x) => x.slug === l.pathway)!;
              return (
                <li key={l.slug}>
                  <Link href={`/lesson/${l.slug}`} className="block rounded-ui px-2 py-2 text-small hover:bg-surface-2">
                    <span className="font-medium">{l.title}</span>
                    <span className="block text-text-2">{p.name}{p.source && p.source !== p.name ? `, from ${p.source}` : ""}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
