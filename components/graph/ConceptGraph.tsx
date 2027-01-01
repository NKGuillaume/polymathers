"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CornersOutIcon } from "@phosphor-icons/react/dist/ssr/CornersOut";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { conceptDetails, wholeGraph, type ConceptDetails } from "@/app/(app)/concepts/actions";
import { hasSubjectArt, SubjectBadge, SubjectGlyph } from "@/components/SubjectArt";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import { searchConcepts, shownNodes, tiesOf, type EdgeKind, type Graph, type GraphNode, type Status } from "@/lib/concept-graph";
import type { PathwayInfo } from "@/lib/concepts";
import { isInPathways, unpack, type SentGraph } from "@/lib/graph-part";
import { ARROWS, DASH, GraphView, NEW } from "./view";

type Props = {
  sent: SentGraph;
  pathways: PathwayInfo[];
  enrolled: string[];
  status: Record<string, Status>;
  ready: string[];
  weak: string[];
  review: Record<string, string>;
  start: { view: string; at: string | null; subject?: string };
};

const STATUS: Record<Status, string> = { new: "New", progress: "In progress", mastered: "Mastered", due: "Due for review" };
const EDGES: Record<EdgeKind, string> = { needs: "Builds on", applies: "Applies elsewhere", related: "Related", part: "Belongs to" };
const INKS = ["rail", "text", "surface", "field", "focus", "accent"];
const FEW = 12;
const ALL_KINDS = Object.keys(EDGES) as EdgeKind[];
const SELECT = `${INPUT} min-h-11 cursor-pointer py-2 text-small`;
const ICON = "grid size-11 place-items-center rounded-ui border-[1.5px] border-field bg-surface hover:bg-surface-2";

export function Mark({ status, tone }: { status: Status; tone?: string }) {
  const colour = tone ? `var(--subject-${tone}, var(--text))` : "var(--text)";
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0">
      <circle cx="10" cy="10" r="5" fill={colour} opacity={status === "new" ? NEW : 1} />
      {status === "progress" && <path d="M10 17.5A7.5 7.5 0 0 1 10 2.5" fill="none" stroke="var(--text)" strokeWidth="1.75" />}
      {(status === "mastered" || status === "due") && <circle cx="10" cy="10" r="7.5" fill="none" stroke="var(--text)" strokeWidth="1.75" />}
      {status === "due" && <circle cx="15.25" cy="4.75" r="3.5" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.5" />}
    </svg>
  );
}

export function ConceptGraph({ sent: firstSent, pathways, enrolled, status, ready, weak, review, start }: Props) {
  const [sent, setSent] = useState(firstSent);
  const graph = useMemo(() => unpack(sent), [sent]);
  const nodes = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph]);
  const [askedView, setAskedView] = useState(start.view);
  const [loadedView] = useState(start.view);
  const view = sent.isWhole ? askedView : loadedView;
  const [selected, setSelected] = useState(() => graph.nodes.find((n) => n.kind === "concept" && n.slug === start.at)?.id ?? null);
  const subjects = useMemo(() => graph.nodes.filter((n) => n.kind === "subject").toSorted((a, b) => a.name.localeCompare(b.name)), [graph]);
  const [off, setOff] = useState<string[]>(() => subjects.some((s) => s.slug === start.subject)
    ? subjects.filter((s) => s.slug !== start.subject).map((s) => s.slug)
    : []);
  const visibleSubjects = subjects.filter((s) => !off.includes(s.slug));
  const singleSubject = off.length && visibleSubjects.length === 1 ? visibleSubjects[0] : undefined;
  const [show, setShow] = useState("");
  const [find, setFind] = useState("");
  const [most, setMost] = useState(FEW);
  const [kinds, setKinds] = useState<EdgeKind[]>(ALL_KINDS);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inks = useRef<HTMLSpanElement>(null);
  const stage = useRef<GraphView | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const selectedNode = selected ? nodes.get(selected) : undefined;
  const isSelectedComplete = !selectedNode || selectedNode.kind === "subject" || isInPathways(selectedNode, loadedView === "mine" ? enrolled : [loadedView]);
  const needsRest = !sent.isWhole && (askedView !== loadedView || !isSelectedComplete);
  const [tries, setTries] = useState(0);
  const [failedTry, setFailedTry] = useState<number | null>(null);
  const didRestFail = failedTry === tries;
  const forgetFailure = () => { if (didRestFail) setTries(tries + 1); };
  useEffect(() => {
    if (!needsRest) return;
    let isWanted = true;
    const fail = () => { if (isWanted) setFailedTry(tries); };
    wholeGraph().then((whole) => { if (!whole) fail(); else if (isWanted) setSent(whole); }, fail);
    return () => { isWanted = false; };
  }, [needsRest, tries]);

  const fits = useMemo(() => {
    const inView = view === "all" ? null : new Set(view === "mine" ? enrolled : [view]);
    const set = show === "ready" ? new Set(ready) : show === "weak" ? new Set(weak) : null;
    return graph.nodes.filter((n) => n.kind === "concept" && (!inView || n.pathways.some((p) => inView.has(p))) && (!show || (set ? set.has(n.id) : (status[n.id] ?? "new") === show)));
  }, [graph, view, show, enrolled, ready, weak, status]);
  const counts = useMemo(() => Map.groupBy(fits, (n) => n.subject), [fits]);
  const found = useMemo(() => searchConcepts(fits, find, off), [fits, find, off]);
  const list = useMemo(() => {
    const open = new Set(ready);
    const turn = (n: GraphNode) => ["due", "progress", "new", "mastered"].indexOf(status[n.id] ?? "new") + (open.has(n.id) ? -0.5 : 0);
    return found.listed.toSorted((a, b) => turn(a) - turn(b) || a.name.localeCompare(b.name));
  }, [found, ready, status]);
  const edges = useMemo(() => graph.edges.filter((e) => kinds.includes(e.kind)), [graph, kinds]);
  const scene = useMemo(() => {
    const on = new Set(fits.filter((n) => !off.includes(n.subject)).map((n) => n.id));
    const shown = shownNodes({ nodes: graph.nodes, edges }, (n) => on.has(n.id), selected);
    const focused = view !== "all" && view !== "mine" && !selected;
    const visible = graph.nodes.filter((n) => shown.has(n.id) && (!focused || n.kind === "concept" || (n.kind === "pathway" && n.slug === view)));
    return { nodes: visible, edges, status, selected, choices: `${view} ${show} ${off.join(",")}` };
  }, [graph, edges, fits, off, selected, status, view, show]);
  const links = useMemo(() => {
    const shown = new Set(scene.nodes.map((n) => n.id));
    return edges.filter((e) => e.kind !== "part" && shown.has(e.from) && shown.has(e.to)).length;
  }, [scene, edges]);

  useEffect(() => {
    const made = new GraphView(canvas.current!, inks.current!, (id) => {
      setSelected(id);
      if (id && window.matchMedia("(max-width: 1023px)").matches) {
        requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "start" }));
      }
    });
    stage.current = made;
    return () => made.destroy();
  }, []);
  useEffect(() => {
    stage.current?.show(scene);
  }, [scene]);
  const node = selected ? nodes.get(selected)! : null;
  const at = node?.kind === "concept" ? node.slug : null;
  useEffect(() => {
    const query = new URLSearchParams({ ...(singleSubject && { subject: singleSubject.slug }), ...(askedView !== "all" && { view: askedView }), ...(at && { at }) }).toString();
    history.replaceState(null, "", `/concepts${query && `?${query}`}`);
  }, [askedView, at, singleSubject]);

  const choose = (id: string | null) => {
    forgetFailure();
    setSelected(id);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>(id ? "h2" : "input")?.focus());
  };
  const see = (next: string) => { forgetFailure(); setAskedView(next); setOff([]); };
  const flip = (slug: string) => setOff((had) => (had.includes(slug) ? had.filter((s) => s !== slug) : [...had, slug]));
  const inside = subjects.filter((s) => counts.has(s.slug));
  const hidden = inside.filter((s) => off.includes(s.slug)).length;
  const dots = scene.nodes.filter((n) => n.kind === "concept").length;
  const one = askedView !== "all" && askedView !== "mine";
  const mine = pathways.filter((p) => enrolled.includes(p.slug));
  const others = pathways.filter((p) => !enrolled.includes(p.slug));
  const nothingStarted = view === "mine" && !enrolled.length;

  const reset = () => {
    setFind("");
    setShow("");
    setMost(FEW);
    setKinds(ALL_KINDS);
    see("all");
    choose(null);
  };
  const filtered = off.length || find.trim() || show || askedView !== "all" || kinds.length !== ALL_KINDS.length;
  return (
    <div className="flex flex-col px-4 py-6 md:px-8 lg:h-dvh lg:min-h-[760px]">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="text-display-sm">Concept graph</h1>
          <p className="mt-1 text-small text-text-2">Choose a pathway to focus the map. Select an idea to see its prerequisites and lessons.</p>
        </div>
        <div role="group" aria-label="View" className="grid w-full grid-cols-2 items-center gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {[["all", "All concepts"], ["mine", "My pathways"]].map(([key, name]) => (
            <button key={key} type="button" aria-pressed={askedView === key} onClick={() => see(key)} className={`${BUTTON} ${GHOST} aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-ground`}>
              {name}
            </button>
          ))}
          <select aria-label="One pathway" value={one ? askedView : ""} onChange={(e) => see(e.target.value || "all")} className={`${SELECT} col-span-2 min-w-0 sm:w-80! ${one ? "border-text" : ""}`}>
            <option value="">One pathway</option>
            {[["Started", mine], ["Not started", others]].map(([name, group]) => (group as PathwayInfo[]).length > 0 && (
              <optgroup key={name as string} label={name as string}>
                {(group as PathwayInfo[]).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </optgroup>
            ))}
          </select>
          <select aria-label="Show" value={show} onChange={(e) => setShow(e.target.value)} className={`${SELECT} col-span-2 min-w-0 sm:w-52! ${show ? "border-text" : ""}`}>
            <option value="">Every level</option>
            <option value="ready">What to learn next</option>
            <option value="weak">Needs more practice</option>
            {Object.entries(STATUS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,34%)] lg:grid-rows-[minmax(0,1fr)_auto]">
        <div className="relative h-[46dvh] min-h-80 overflow-hidden rounded-[20px] border border-line bg-surface lg:h-auto">
          <button type="button" className={`${BUTTON} ${GHOST} absolute bottom-2 left-2 z-1 bg-surface max-sm:px-2 lg:hidden`} onClick={() => choose(null)}>Find an idea</button>
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(100%-3.75rem)] w-full touch-none select-none" />
          <span ref={inks} hidden>
            {INKS.map((name) => <span key={name} data-ink={name} style={{ color: `var(--${name})` }} />)}
            {subjects.map((s) => <span key={s.slug} data-ink={s.slug} style={{ color: `var(--subject-${s.slug}, var(--text))` }}>
              {hasSubjectArt(s.slug) && <SubjectGlyph subject={s.slug} />}
            </span>)}
          </span>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1 border-t border-line px-2 py-2">
            <span className="mr-auto hidden pl-2 text-small text-text-2 lg:block">Drag to move</span>
            <button type="button" aria-label="Zoom in" onClick={() => stage.current?.zoom(1.5)} className={ICON}><PlusIcon size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Zoom out" onClick={() => stage.current?.zoom(1 / 1.5)} className={ICON}><MinusIcon size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Show the whole graph" onClick={() => stage.current?.fit()} className={ICON}><CornersOutIcon size={18} aria-hidden="true" /></button>
          </div>
          <div role="status" className="absolute top-3 left-3">
            {needsRest && (
              <p className="flex min-h-11 items-center gap-3 rounded-ui border-[1.5px] border-field bg-surface px-3 text-small">
                {didRestFail ? "The rest of the graph didn't load." : "Loading the rest of the graph"}
                {didRestFail && <button type="button" onClick={forgetFailure} className="min-h-11 rounded-ui font-semibold underline">Try again</button>}
              </p>
            )}
          </div>
          {!scene.nodes.length && !needsRest && (
            <div className="absolute inset-x-0 top-0 bottom-16 grid place-content-center justify-items-center gap-4 p-6 text-center">
              <p>{nothingStarted ? "Start a pathway and its concepts appear here." : "No concept fits these choices."}</p>
              {!nothingStarted && <button type="button" className={`${BUTTON} ${GHOST}`} onClick={reset}>Show all concepts</button>}
              {nothingStarted && <Link href="/pathways" className={`${BUTTON} ${PRIMARY}`}>See the pathways</Link>}
            </div>
          )}
        </div>

        <div className={`${node ? "hidden lg:flex" : "flex"} order-last flex-wrap items-center gap-x-4 lg:order-none lg:col-start-1 lg:row-start-2`}>
          <fieldset className="contents">
            <legend className="sr-only">Lines to draw</legend>
            {ALL_KINDS.map((kind) => (
              <label key={kind} className="flex min-h-11 cursor-pointer items-center gap-2 text-small">
                <input type="checkbox" checked={kinds.includes(kind)} onChange={() => setKinds((had) => (had.includes(kind) ? had.filter((k) => k !== kind) : [...had, kind]))} className="size-4 accent-text" />
                <svg aria-hidden="true" viewBox="0 0 24 8" className="h-2 w-6">
                  <path d={ARROWS.includes(kind) ? "M1 4H16" : "M1 4H23"} stroke={kind === "part" ? "var(--line)" : "var(--field)"} strokeWidth="2" strokeLinecap="round" strokeDasharray={DASH[kind].join(" ")} />
                  {ARROWS.includes(kind) && <path d="M23 4L16 0.5V7.5Z" fill="var(--field)" />}
                </svg>
                {EDGES[kind]}
              </label>
            ))}
          </fieldset>
          <ul aria-label="What the marks mean" className="flex flex-wrap gap-x-4 gap-y-1 text-small">
            {(Object.keys(STATUS) as Status[]).map((s) => <li key={s} className="flex items-center gap-1.5"><Mark status={s} />{STATUS[s]}</li>)}
          </ul>
        </div>

        <div ref={panel} className="min-h-0 scroll-mt-3 rounded-[20px] border border-line bg-surface p-4 lg:row-span-2 lg:overflow-y-auto">
          {Boolean(filtered) && (
            <div className="mb-2 flex items-center justify-between gap-2 text-small">
              <span className="min-w-0 font-semibold wrap-anywhere">{singleSubject?.name ?? pathways.find((pathway) => pathway.slug === askedView)?.name ?? "Filtered view"}</span>
              <button type="button" className="min-h-11 shrink-0 px-1 font-semibold underline" onClick={reset}>Reset filters</button>
            </div>
          )}
          {node ? (
            <Details key={node.id} node={node} nodes={nodes} graph={graph} pathways={pathways} status={status} review={review[node.id]} weak={weak.includes(node.id)} choose={choose} open={(slug) => { see(slug); choose(null); }} />
          ) : (
            <section aria-labelledby="list">
              <input type="search" aria-label="Find a concept" placeholder="Find a concept" value={find} onChange={(e) => setFind(e.target.value)} className={INPUT} />
              {!find.trim() && (inside.length > 1 || hidden > 0) && (
                <fieldset className="mt-4">
                  <legend className="sr-only">Subjects to show</legend>
                  <label className="flex min-h-11 cursor-pointer items-center gap-2 font-medium">
                    <input type="checkbox" checked={!hidden} ref={(box) => { if (box) box.indeterminate = hidden > 0 && hidden < inside.length; }} onChange={() => setOff(hidden ? [] : inside.map((s) => s.slug))} className="size-4 accent-text" />
                    Every subject
                  </label>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-x-2">
                    {inside.map((s) => (
                      <label key={s.slug} className={`flex min-h-11 cursor-pointer items-center gap-2 text-small ${off.includes(s.slug) ? "text-text-2" : ""}`}>
                        <input type="checkbox" checked={!off.includes(s.slug)} onChange={() => flip(s.slug)} className="size-4 shrink-0 accent-text" />
                        {hasSubjectArt(s.slug) ? <SubjectBadge subject={s.slug} /> : <span aria-hidden="true" className="size-3 shrink-0 rounded-full" style={{ background: `var(--subject-${s.slug}, var(--text))` }} />}
                        <span className="min-w-0 leading-tight wrap-anywhere">{s.name} <span className="text-text-2 tabular-nums">{counts.get(s.slug)!.length}</span></span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {!list.length && find.trim() && !found.hidden.length && (
                <p role="status" className="mt-4 text-small">No matches here. Try a shorter name or reset the filters.</p>
              )}
              <h2 id="list" className="mt-4 text-title">
                {list.length === 1 ? "1 concept" : `${list.length} concepts`}
              </h2>
              {find.trim() && found.hidden.length > 0 && (
                <div className="mt-2">
                  <p>{found.hidden.length === 1 ? "1 match is" : `${found.hidden.length} matches are`} in subjects you have hidden.</p>
                  <button type="button" onClick={() => { setOff([]); choose(null); }} className={`${BUTTON} ${GHOST} mt-2`}>Show every subject</button>
                </div>
              )}
              <p className="text-small text-text-2">{links === 1 ? "1 link" : `${links} links`} between the {dots} drawn</p>
              <ul className="mt-2">
                {list.slice(0, most).map((n) => (
                  <li key={n.id} className="border-b border-line">
                    <button type="button" onClick={() => choose(n.id)} className="flex min-h-14 w-full items-center gap-2 rounded-ui py-2 text-left hover:bg-surface-2">
                      <Mark status={status[n.id] ?? "new"} tone={n.subject} />
                      <span className="min-w-0 flex-1 font-medium wrap-anywhere">{n.name}</span>
                      <span className={`max-w-24 rounded-ui px-2 py-1 text-center text-label ${status[n.id] === "due" ? "bg-accent text-on-accent" : "bg-surface-2 text-text-2"}`}>{STATUS[status[n.id] ?? "new"]}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {list.length > most && <button type="button" onClick={() => setMost(most + 4 * FEW)} className={`${BUTTON} ${GHOST} mt-3 w-full`}>Show more</button>}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

type DetailsProps = {
  node: GraphNode; nodes: Map<string, GraphNode>; graph: Graph; pathways: PathwayInfo[]; status: Record<string, Status>;
  review?: string; weak: boolean; choose: (id: string | null) => void; open: (pathway: string) => void;
};

function Details({ node, nodes, graph, pathways, status, review, weak, choose, open }: DetailsProps) {
  const [details, setDetails] = useState<ConceptDetails | "waiting" | "failed">("waiting");
  const isWaiting = node.kind === "concept" && details === "waiting";
  useEffect(() => {
    if (!isWaiting) return;
    let isHere = true;
    conceptDetails(node.id).then((found) => isHere && setDetails(found ?? "failed"), () => isHere && setDetails("failed"));
    return () => { isHere = false; };
  }, [node.id, isWaiting]);
  const known = typeof details === "string" ? null : details;
  const past = known?.history;
  const ties = tiesOf(node.id, graph.edges);
  const inside = pathways.filter((p) => node.pathways.includes(p.slug));
  const concept = node.kind === "concept";
  const mark = status[node.id] ?? "new";
  const groups = [
    { title: "Builds on", ids: ties.filter((t) => ARROWS.includes(t.edge.kind) && t.edge.to === node.id).map((t) => t.id) },
    { title: "Leads to", ids: ties.filter((t) => ARROWS.includes(t.edge.kind) && t.edge.from === node.id).map((t) => t.id) },
    { title: "Related to", ids: ties.filter((t) => t.edge.kind === "related").map((t) => t.id) },
    { title: node.kind === "subject" ? "Pathways" : "Concepts", ids: concept ? [] : ties.filter((t) => t.edge.from === node.id).map((t) => t.id) },
  ].filter((g) => g.ids.length);
  const weakest = past ? [...past.settings, ...past.abilities].filter((t) => t.right / t.of < 0.7).toSorted((a, b) => a.right / a.of - b.right / b.of)[0] : undefined;

  return (
    <section aria-labelledby="concept" className="pb-6">
      <div className="flex items-start justify-between gap-3">
        <h2 id="concept" tabIndex={-1} className="flex min-w-0 items-center gap-2 pt-1.5 text-heading wrap-anywhere outline-none">{!concept && <SubjectBadge subject={node.subject} />}{node.name}</h2>
        <button type="button" aria-label="Back to the list" onClick={() => choose(null)} className={`${ICON} shrink-0`}><XIcon size={18} aria-hidden="true" /></button>
      </div>
      {concept && (
        <p className="mt-2 flex flex-wrap items-center gap-2 text-small">
          <Mark status={mark} tone={node.subject} />
          {STATUS[mark]}
          {review && mark !== "due" && <span className="text-text-2">Review {review}</span>}
        </p>
      )}
      {isWaiting && <p role="status" className="mt-3 text-text-2">Loading what it means</p>}
      {details === "failed" && (
        <p role="alert" className="mt-3">
          This idea&apos;s details didn&apos;t load.{" "}
          <button type="button" onClick={() => setDetails("waiting")} className="min-h-11 rounded-ui font-semibold underline">Try again</button>
        </p>
      )}
      {known?.definition && <p className="mt-3">{known.definition}</p>}
      {concept && (known || mark === "due") && (
        <div className="mt-4 flex flex-wrap gap-2">
          {mark === "due" && <Link href="/review" className={`${BUTTON} ${PRIMARY}`}>Review now</Link>}
          {known && known.lessons.length > 0 && <Link href={`/lesson/${known.lessons[0].slug}`} className={`${BUTTON} ${mark === "due" ? GHOST : PRIMARY}`}>{mark === "new" ? "Learn it" : weak ? "Go over the lesson" : "Open the lesson"}</Link>}
        </div>
      )}
      {node.kind === "pathway" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/pathways/${node.slug}`} className={`${BUTTON} ${PRIMARY}`}>Open the pathway</Link>
          <button type="button" onClick={() => open(node.slug)} className={`${BUTTON} ${GHOST}`}>Show only this</button>
        </div>
      )}

      {past?.last && (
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
                    {n.kind === "concept" ? <><Mark status={status[id] ?? "new"} tone={n.subject} /><span className="sr-only">{STATUS[status[id] ?? "new"]}: </span></> : <SubjectBadge subject={n.subject} />}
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

      {known && (
        <div className="mt-6">
          <h3 className="text-title">{inside.length > 1 ? `Taught in ${inside.length} pathways` : "Taught in"}</h3>
          <ul className="mt-1 grid gap-1">
            {known.lessons.map((l) => {
              const p = pathways.find((x) => x.slug === l.pathway);
              return (
                <li key={l.slug}>
                  <Link href={`/lesson/${l.slug}`} className="block rounded-ui px-2 py-2 text-small hover:bg-surface-2">
                    <span className="font-medium">{l.title}</span>
                    {p && <span className="block text-text-2">{p.name}{p.source && p.source !== p.name ? `, from ${p.source}` : ""}</span>}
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
