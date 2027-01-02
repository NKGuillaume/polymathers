import type { Figure as Fig, Still } from "@/lib/content/figure";
import { Ask } from "./Ask";
import { Board } from "./Board";
import { Clues } from "./Clues";
import { Crowd } from "./Crowd";
import { Draws } from "./Draws";
import { Explore } from "./Explore";
import { Head, Label, SVG, W, wide } from "./ink";
import { Fit } from "./Fit";
import { Machine } from "./Machine";
import { Motion } from "./Motion";
import { Inline } from "./Prose";
import { Shadow } from "./Shadow";
import { Sheet } from "./Sheet";
import { Values } from "./Values";

type Of<K extends Fig["kind"]> = Extract<Fig, { kind: K }>;
type P = readonly [number, number];

const BOX = "rounded-ui border-[1.5px] px-3 py-2";
const tone = (mark?: boolean) => (mark ? "border-accent-edge bg-accent text-on-accent" : "border-field bg-surface");

export function Figure({ figure: f, captionBeside = false }: { figure: Fig; captionBeside?: boolean }) {
  const caption = (
    <figcaption className={captionBeside ? "max-md:mt-4 max-md:text-small max-md:text-text-2 md:text-card" : f.kind === "explore" ? "mb-4 text-ui" : "mt-4 text-small text-text-2"}>
      <Inline markdown={f.caption} />
      {f.kind === "image" && (
        <span className="mt-1 block text-label font-normal text-text-2">
          {f.credit}, {f.license}.{" "}
          <a href={f.source} rel="noreferrer" target="_blank" className="underline">
            Source<span className="sr-only"> of the picture, opens in a new tab</span>
          </a>
        </span>
      )}
    </figcaption>
  );
  const frame = `w-full ${captionBeside ? "max-w-[480px] md:grid md:max-w-none md:grid-cols-2 md:items-center md:gap-8 lg:grid-cols-[minmax(0,528px)_minmax(0,1fr)] lg:gap-12" : "max-w-[528px]"}`;
  if (f.kind === "board") return <Board board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "machine") return <Machine board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "motion") return <Motion motion={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "sheet") return <Sheet sheet={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "clues") return <Clues board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "shadow") return <Shadow board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "fit") return <Fit board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "crowd") return <Crowd crowd={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "values") return <Values board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "draws") return <Draws board={f} caption={f.caption} alt={f.alt} />;
  if (f.kind === "ask") return <AskFigure f={f} />;
  if (f.kind !== "explore")
    return (
      <figure className={frame}>
        <div className="figure">
          <Drawing f={f} />
        </div>
        {caption}
      </figure>
    );
  return (
    <figure className="figure w-full max-w-[528px]">
      {!captionBeside && caption}
      <p className="sr-only">{f.alt}</p>
        <Explore control={f.control} start={f.start} frames={f.frames.map((x) => ({ t: x.t, still: <Drawing f={x.figure} />, caption: <Inline markdown={x.figure.caption} /> }))} />
    </figure>
  );
}

const text = (markdown: string | undefined) => markdown && <Inline markdown={markdown} />;

const AskFigure = ({ f }: { f: Of<"ask"> }) => (
  <Ask
    guess={f.guess}
    after={f.after && { guess: f.after.guess, says: Object.fromEntries(Object.entries(f.after.says).map(([option, reply]) => [option, text(reply)])) }}
    alt={f.alt}
    question={text(f.caption)}
    views={f.views.map((view) => ({ ...view, says: text(view.says) }))}
    options={f.options.map((option) => ({ t: option.t, label: text(option.t), isRight: !!option.right, note: text(option.note) }))}
    then={text(f.then)}
  />
);

const Drawing = ({ f }: { f: Still }) => (
  <div role="img" aria-label={f.alt}>
    <div aria-hidden="true">{draw(f)}</div>
  </div>
);

function draw(f: Still) {
  switch (f.kind) {
    case "flow": return <Flow f={f} />;
    case "compare": return <Compare f={f} />;
    case "layers": return <Layers f={f} />;
    case "table": return <Table f={f} />;
    case "cells": return <Cells f={f} />;
    case "graph": return <Graph f={f} />;
    case "plot": return <Plot f={f} />;
    case "bars": return <Bars f={f} />;
    case "sequence": return <Sequence f={f} />;
    case "sets": return <Sets f={f} />;
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={f.src} alt="" width={f.width} height={f.height} loading="lazy" className="h-auto max-h-[60dvh] w-full rounded-ui border border-line object-contain" />;
  }
}

function Part({ p, className = "" }: { p: { t: string; n?: string; mark?: boolean }; className?: string }) {
  return (
    <div className={`${BOX} ${tone(p.mark)} ${className}`}>
      <p className="font-semibold"><Inline markdown={p.t} /></p>
      {p.n && <p className={`text-small ${p.mark ? "" : "text-text-2"}`}><Inline markdown={p.n} /></p>}
    </div>
  );
}

function Flow({ f }: { f: Of<"flow"> }) {
  return (
    <div className={f.loop ? "grid grid-cols-[minmax(0,1fr)_72px]" : ""}>
      <div>
        {f.steps.map((s, i) => (
          <div key={i}>
            {i > 0 && (
              <div className="flex min-h-8 items-center gap-2 pl-5 text-label font-normal text-text-2">
                <svg width="12" height="28" viewBox="0 0 12 28" className="shrink-0 text-text"><path d="M6 0V26M1.5 21 6 26.5 10.5 21" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                {f.links?.[i - 1] && <Inline markdown={f.links[i - 1]} />}
              </div>
            )}
            <Part p={s} />
          </div>
        ))}
      </div>
      {f.loop && (
        <div className="relative my-5 border-y-[1.5px] border-r-[1.5px] border-text">
          <svg width="10" height="12" viewBox="0 0 10 12" className="absolute -top-[6.75px] left-0"><path d="M7 1.5 1.5 6 7 10.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <p className="absolute top-1/2 right-2 left-2 -translate-y-1/2 text-right text-label font-normal text-text-2"><Inline markdown={f.loop} /></p>
        </div>
      )}
    </div>
  );
}

function Compare({ f }: { f: Of<"compare"> }) {
  return (
    <div className={`grid gap-3 ${f.columns.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {f.columns.map((c, i) => (
        <div key={i} className="min-w-0">
          <p className={`${BOX} ${tone(c.mark)} flex min-h-14 items-center font-bold wrap-break-word hyphens-auto`}><span><Inline markdown={c.t} /></span></p>
          <ul className="mt-1">
            {c.lines.map((l, k) => (
              <li key={k} className="border-b border-line py-2 text-small wrap-break-word hyphens-auto last:border-0"><Inline markdown={l} /></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Layers({ f }: { f: Of<"layers"> }) {
  return (
    <div className="overflow-hidden rounded-ui border-[1.5px] border-field">
      {f.layers.map((l, i) => (
        <div key={i} className={`flex flex-wrap items-baseline justify-between gap-x-4 px-4 py-3 ${i ? "border-t-[1.5px] border-field" : ""} ${l.mark ? "bg-accent text-on-accent" : "bg-surface"}`}>
          <p className="font-semibold"><Inline markdown={l.t} /></p>
          {l.n && <p className={`text-small ${l.mark ? "" : "text-text-2"}`}><Inline markdown={l.n} /></p>}
        </div>
      ))}
    </div>
  );
}

function Table({ f }: { f: Of<"table"> }) {
  const on = (r: number, c: number) => f.marks?.some(([a, b]) => a === r && b === c);
  return (
    <table className="w-full border-collapse text-small">
      <thead>
        <tr>{f.head.map((h, i) => <th key={i} scope="col" className="border-b-[1.5px] border-text px-2 py-2 max-[359px]:px-1 text-left align-bottom font-bold"><Inline markdown={h} /></th>)}</tr>
      </thead>
      <tbody>
        {f.rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, k) => <td key={k} className={`border-b border-line px-2 py-2 max-[359px]:px-1 align-top ${on(i, k) ? "bg-accent font-semibold text-on-accent" : ""}`}><Inline markdown={c} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Cells({ f }: { f: Of<"cells"> }) {
  return (
    <div className="grid gap-5">
      {f.rows.map((r, i) => (
        <div key={i}>
          {r.label && <p className="mb-1 text-label"><Inline markdown={r.label} /></p>}
          <div className="grid text-center tabular-nums" style={{ gridTemplateColumns: `repeat(${r.cells.length}, minmax(0, ${r.cells.length < 4 ? "120px" : "1fr"}))` }}>
            {r.cells.map((c, k) => (
              <div key={k} className={`-ml-[1.5px] first:ml-0 ${r.marks?.includes(k) ? "relative z-10" : ""}`}>
                <div className={`grid min-h-11 place-items-center border-[1.5px] px-1 text-small font-semibold ${r.ghosts?.includes(k) ? "border-dashed border-field text-text-2" : r.marks?.includes(k) ? "border-on-accent bg-accent text-on-accent" : tone()}`}>
                  <span className="max-w-full wrap-break-word">{c ? <Inline markdown={c} /> : "\u00a0"}</span>
                </div>
                {r.index && <p className="mt-1 text-label font-normal text-text-2">{r.index === true ? k : <Inline markdown={r.index[k]} />}</p>}
              </div>
            ))}
          </div>
          {r.note && <p className="mt-1 text-small text-text-2"><Inline markdown={r.note} /></p>}
        </div>
      ))}
    </div>
  );
}

function Bars({ f }: { f: Of<"bars"> }) {
  const top = f.top ?? (Math.max(...f.bars.map((b) => b.v)) || 1);
  return (
    <div className="grid gap-3">
      {f.bars.map((b, i) => (
        <div key={i}>
          <p className="mb-1 flex justify-between gap-4 text-small">
            <span><Inline markdown={b.t} /></span>
            <span className="shrink-0 font-semibold">{b.s ?? `${b.v.toLocaleString("en-GB")}${f.unit ?? ""}`}</span>
          </p>
          <div className="h-6 overflow-hidden border-l-[1.5px] border-text">
            <div data-bar className={`h-full ${b.mark ? "border-[1.5px] border-l-0 border-accent-edge bg-accent" : "bg-field"}`} style={{ transform: `translateX(calc(${b.v ? `max(4px, ${(b.v / top) * 100}%)` : "0%"} - 100%))` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Graph({ f }: { f: Of<"graph"> }) {
  const k = W / 100;
  const nodes = new Map(
    f.nodes.map((n) => {
      const lines = n.t.split("|").length;
      const r = Math.max(17, wide(n.t) / 2 + 7);
      const w = n.shape === "circle" ? r : n.t ? wide(n.t) / 2 + (n.shape === "text" ? 3 : 10) : 6;
      const h = n.shape === "circle" ? r : (lines * 17) / 2 + (n.shape === "text" ? 2 : 8);
      return [n.id, { ...n, w, h, cx: Math.min(W - w - 1, Math.max(w + 1, n.x * k)), cy: Math.min(f.height * k - h - 1, Math.max(h + 1, n.y * k)) }] as const;
    }),
  );
  const edge = (n: { cx: number; cy: number; w: number; h: number; shape?: string }, p: P): P => {
    const dx = p[0] - n.cx, dy = p[1] - n.cy;
    const s = n.shape === "circle" ? n.w / (Math.hypot(dx, dy) || 1) : Math.min(n.w / (Math.abs(dx) || 1e-6), n.h / (Math.abs(dy) || 1e-6));
    return [n.cx + dx * s, n.cy + dy * s];
  };
  return (
    <svg viewBox={`0 0 ${W} ${f.height * k}`} className={SVG}>
      {f.edges.map((e, i) => {
        const a = nodes.get(e.a)!, b = nodes.get(e.b)!;
        const len = Math.hypot(b.cx - a.cx, b.cy - a.cy) || 1;
        const off = (e.bend ?? 0) * 2;
        const c: P = [(a.cx + b.cx) / 2 - ((b.cy - a.cy) / len) * off, (a.cy + b.cy) / 2 + ((b.cx - a.cx) / len) * off];
        const p = edge(a, c), q = edge(b, c);
        const mid: P = [p[0] / 4 + c[0] / 2 + q[0] / 4, p[1] / 4 + c[1] / 2 + q[1] / 4];
        return (
          <g key={i}>
            <path d={`M${p[0]} ${p[1]}Q${c[0]} ${c[1]} ${q[0]} ${q[1]}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray={e.dashed ? "5 4" : undefined} />
            {!e.plain && <Head from={c} to={q} />}
            {e.both && <Head from={c} to={p} />}
            {e.t && (
              <>
                <rect x={mid[0] - wide(e.t, 6.8) / 2 - 2} y={mid[1] - e.t.split("|").length * 8.5} width={wide(e.t, 6.8) + 4} height={e.t.split("|").length * 17} fill="var(--ground)" data-gap="" />
                <Label x={mid[0]} y={mid[1]} s={e.t} quiet halo={false} />
              </>
            )}
          </g>
        );
      })}
      {[...nodes.values()].map((n) => {
        const skin = { fill: n.mark ? "var(--accent)" : "var(--surface)", stroke: n.mark ? "var(--accent-edge)" : n.ghost ? "var(--field)" : "var(--text)", strokeWidth: 1.5, strokeDasharray: n.ghost ? "4 4" : undefined };
        return (
          <g key={n.id}>
            {n.shape === "circle" ? <circle cx={n.cx} cy={n.cy} r={n.w} {...skin} /> : n.shape !== "text" && <rect x={n.cx - n.w} y={n.cy - n.h} width={n.w * 2} height={n.h * 2} rx={n.t ? 8 : 0} {...skin} />}
            <Label x={n.cx} y={n.cy} s={n.t} bold={n.shape !== "text"} on={n.mark && n.shape !== "text"} quiet={n.ghost || n.shape === "text"} halo={n.shape === "text"} />
          </g>
        );
      })}
    </svg>
  );
}

function Plot({ f }: { f: Of<"plot"> }) {
  const axes = f.axes !== false;
  const tick = (v: number | [number, string]): [number, string] => (typeof v === "number" ? [v, String(v).replace("-", "\u2212")] : v);
  const xt = (f.xticks ?? []).map(tick), yt = (f.yticks ?? []).map(tick);
  const left = axes ? 10 + Math.max(0, ...yt.map(([, s]) => wide(s))) : 4;
  const right = 10, top = axes && f.ylabel ? 26 : 10, w = W - left - right;
  const bottom = !axes ? 6 : (xt.length ? 22 : 6) + (f.xlabel ? 20 : 0);
  const h = f.equal ? (w * (f.y[1] - f.y[0])) / (f.x[1] - f.x[0]) : 190;
  const X = (v: number) => left + ((v - f.x[0]) / (f.x[1] - f.x[0])) * w;
  const Y = (v: number) => top + h - ((v - f.y[0]) / (f.y[1] - f.y[0])) * h;
  const inside = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, v));
  const ox = X(inside(0, f.x)), oy = Y(inside(0, f.y));
  const path = (ps: readonly P[]) => ps.map(([a, b], i) => `${i ? "L" : "M"}${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join("");
  const areas = (marked: boolean) => f.marks.flatMap((m) => ("area" in m && (m.mark || !marked) ? [m.area] : []));
  const onMark = (p: P) => within(p, areas(true));
  const onArea = (p: P) => within(p, areas(false));
  const within = ([x, y]: P, shapes: P[][]) =>
    shapes.some((ps) => ps.reduce((inside, [ax, ay], i) => { const [bx, by] = ps[(i || ps.length) - 1]; return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !inside : inside; }, false));
  const label = (t: string | undefined, at: P | undefined, or: P) => { const p = at ?? or; const on = onMark(p); return t && <Label x={X(p[0])} y={Y(p[1])} s={t} bold on={on} halo={!onArea(p)} />; };
  return (
    <svg viewBox={`0 0 ${W} ${top + h + bottom}`} className={SVG}>
      {f.marks.map((m, i) => "area" in m && <path key={i} d={`${path(m.area)}Z`} fill={m.mark ? "var(--accent)" : "var(--surface-2)"} stroke={m.mark ? "var(--on-accent)" : "var(--field)"} strokeWidth="1.5" strokeLinejoin="round" />)}
      {axes && (
        <g>
          <path d={`M${left} ${oy}H${W - right}M${ox} ${top + h}V${top}`} fill="none" stroke="var(--field)" strokeWidth="1.5" />
          {xt.map(([v, s]) => <g key={v}><path d={`M${X(v)} ${oy - 3}v6`} stroke="var(--field)" strokeWidth="1.5" /><Label x={Math.min(W - wide(s) / 2, Math.max(wide(s) / 2, X(v)))} y={top + h + 13} s={s} quiet /></g>)}
          {yt.map(([v, s]) => <g key={v}><path d={`M${ox - 3} ${Y(v)}h6`} stroke="var(--field)" strokeWidth="1.5" /><Label x={left - 7} y={Y(v)} s={s} anchor="end" quiet /></g>)}
          {f.xlabel && <Label x={W - right} y={top + h + bottom - 9} s={f.xlabel} anchor="end" quiet />}
          {f.ylabel && <Label x={2} y={9} s={f.ylabel} anchor="start" quiet />}
        </g>
      )}
      {f.marks.map((m, i) => {
        if ("line" in m)
          return (
            <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={m.dashed ? "6 5" : undefined}>
              <path d={path(m.line)} stroke={m.mark ? "var(--accent-edge)" : "currentColor"} strokeWidth={m.mark ? 6 : 2} />
              {m.mark && <path d={path(m.line)} stroke="var(--accent)" strokeWidth="3" />}
            </g>
          );
        if ("dots" in m)
          return (
            <g key={i}>
              {m.dots.map((p, j) => {
                const ink = onMark(p) ? "var(--on-accent)" : m.mark ? "var(--accent-edge)" : "currentColor";
                return <circle key={j} cx={X(p[0])} cy={Y(p[1])} r={m.dots.length > 20 ? 3 : 5} fill={m.hollow ? "var(--ground)" : m.mark ? "var(--accent)" : ink} stroke={ink} strokeWidth="1.5" />;
              })}
            </g>
          );
        if ("arrow" in m) {
          const [p, q] = m.arrow.map(([a, b]): P => [X(a), Y(b)]);
          const color = m.mark ? "var(--accent-edge)" : "var(--text)";
          return (
            <g key={i}>
              <path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={color} strokeWidth={m.mark ? 5 : 2} strokeDasharray={m.dashed ? "6 5" : undefined} />
              {m.mark && <path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="var(--accent)" strokeWidth="2.5" />}
              <Head from={p} to={q} color={color} />
            </g>
          );
        }
        return null;
      })}
      {f.marks.map((m, i) => {
        const or: P =
          "line" in m ? m.line[m.line.length - 1]
          : "area" in m ? [m.area.reduce((s, p) => s + p[0], 0) / m.area.length, m.area.reduce((s, p) => s + p[1], 0) / m.area.length]
          : "dots" in m ? m.dots[0]
          : "arrow" in m ? [(m.arrow[0][0] + m.arrow[1][0]) / 2, (m.arrow[0][1] + m.arrow[1][1]) / 2]
          : m.at;
        return <g key={i}>{"text" in m ? <Label x={X(m.at[0])} y={Y(m.at[1])} s={m.text} quiet on={onMark(m.at)} halo={!onArea(m.at)} /> : label(m.t, m.at, or)}</g>;
      })}
    </svg>
  );
}

function Sequence({ f }: { f: Of<"sequence"> }) {
  const lane = (i: number) => (W / f.who.length) * (i + 0.5);
  const rows = f.steps.map((s) => ("at" in s ? s.note : s.t).split("|").length * 17 + ("at" in s ? 26 : 24));
  const tops = rows.map((_, i) => 44 + rows.slice(0, i).reduce((a, b) => a + b, 0));
  const height = tops[tops.length - 1] + rows[rows.length - 1] + 8;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className={SVG}>
      {f.who.map((w, i) => {
        const half = Math.min(W / f.who.length / 2 - 3, wide(w) / 2 + 10);
        return (
          <g key={i}>
            <path d={`M${lane(i)} 32V${height}`} stroke="var(--field)" strokeWidth="1.5" strokeDasharray="2 4" />
            <rect x={lane(i) - half} y="1" width={half * 2} height="30" rx="8" fill="var(--surface)" stroke="var(--text)" strokeWidth="1.5" />
            <Label x={lane(i)} y={16} s={w} bold halo={false} />
          </g>
        );
      })}
      {f.steps.map((s, i) => {
        if ("at" in s) {
          const half = wide(s.note) / 2 + 9;
          const x = Math.min(W - half - 1, Math.max(half + 1, lane(s.at)));
          return (
            <g key={i}>
              <rect x={x - half} y={tops[i] + 4} width={half * 2} height={rows[i] - 14} rx="8" fill={s.mark ? "var(--accent)" : "var(--surface-2)"} stroke={s.mark ? "var(--accent-edge)" : "var(--field)"} strokeWidth="1.5" />
              <Label x={x} y={tops[i] + 4 + (rows[i] - 14) / 2} s={s.note} on={s.mark} halo={false} />
            </g>
          );
        }
        const y = tops[i] + rows[i] - 8;
        const a: P = [lane(s.a), y];
        const b: P = [s.lost ? (lane(s.a) + lane(s.b)) / 2 : lane(s.b), y];
        const half = wide(s.t, 6.9) / 2;
        const x = Math.min(W - half - 2, Math.max(half + 2, (lane(s.a) + lane(s.b)) / 2));
        return (
          <g key={i}>
            <path d={`M${a[0]} ${y}H${b[0]}`} stroke={s.mark ? "var(--accent-edge)" : "currentColor"} strokeWidth={s.mark ? 3 : 1.5} strokeDasharray={s.dashed ? "5 4" : undefined} />
            {s.lost ? <path d={`M${b[0] - 6} ${y - 6}l12 12m0 -12l-12 12`} stroke="currentColor" strokeWidth="2" /> : <Head from={a} to={b} color={s.mark ? "var(--accent-edge)" : undefined} />}
            <Label x={x} y={tops[i] + (rows[i] - 14) / 2} s={s.t} bold={s.mark} />
          </g>
        );
      })}
    </svg>
  );
}

function Sets({ f }: { f: Of<"sets"> }) {
  const [T, L, R] = ["160 39.6", "A88 88 0 0 1 160 184.4", "A88 88 0 0 1 160 39.6"];
  const A = `M${T}A88 88 0 1 0 160 184.4${R}Z`, B = `M${T}A88 88 0 1 1 160 184.4A88 88 0 0 0 160 39.6Z`, AB = `M${T}${L}${R}Z`;
  const fill = (k: "onlyA" | "both" | "onlyB") => (f.mark === k || (f.mark === "a" && k !== "onlyB") || (f.mark === "b" && k !== "onlyA") ? "var(--accent)" : "var(--surface)");
  const on = (k: "onlyA" | "both" | "onlyB") => fill(k) === "var(--accent)";
  return (
    <svg viewBox={`0 0 ${W} ${f.outside ? 228 : 204}`} className={SVG}>
      <g stroke="var(--text)" strokeWidth="1.5" strokeLinejoin="round">
        <path d={A} fill={fill("onlyA")} />
        <path d={B} fill={fill("onlyB")} />
        <path d={AB} fill={fill("both")} />
      </g>
      <Label x={92} y={10} s={f.a} bold />
      <Label x={228} y={10} s={f.b} bold />
      <Label x={72} y={112} s={f.onlyA} on={on("onlyA")} halo={false} />
      <Label x={160} y={112} s={f.both} on={on("both")} halo={false} />
      <Label x={248} y={112} s={f.onlyB} on={on("onlyB")} halo={false} />
      {f.outside && <Label x={160} y={216} s={f.outside} quiet />}
    </svg>
  );
}
