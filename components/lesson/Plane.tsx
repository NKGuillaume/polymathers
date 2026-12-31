"use client";

import { useId, useRef, useState } from "react";
import type { Plane as PlaneData, Tone } from "@/lib/content/plane";
import { HELP } from "@/lib/help";
import { carry, grab, isHeldBy, type Hold } from "@/lib/hold";
import { cornersOf, DOES_NOTHING, send, SIZES } from "@/lib/matrix";
import { acrossPicture, samePoint, snapTo, steppedBy, whereIs, type Point } from "@/lib/plane";
import { Head, Label, SVG, W, wide } from "./ink";

export type Tip = { at: Point; name: string; onMove: (to: Point) => void; onDrop?: () => void; onStep?: (toward: Point) => void };
export type Placing = { at: (point: Point) => Point; unit: number };
type Props = {
  plane: PlaneData;
  help: number;
  alt: string;
  paint?: Point[];
  between?: [Point, Point];
  under?: (placing: Placing) => React.ReactNode;
  tips?: Tip[];
  choose?: { names: string[]; chosen: string; onChoose: (name: string) => void };
};

const INK: Record<Tone, { color: string; width: number; dash?: string }> = {
  plain: { color: "var(--text)", width: 2 },
  active: { color: "var(--accent-edge)", width: 5 },
  wrong: { color: "var(--wrong)", width: 3 },
  good: { color: "var(--good)", width: 3 },
  quiet: { color: "var(--field)", width: 2, dash: "6 5" },
};
const SIDE = 26;
const EDGE = 12;
const BOTTOM = 22;
const TALLEST = 250;
const WIDEST_ON_SCREEN = 420;
const NAME_ROOM = 18;
const ROOM_FOR_NUMBER = 24;
const NUMBER_STEPS = [1, 2, 5, 10, 20, 50];
const LABEL_GAP = 13;
const LINE_NAME_IN = 22;
const LINE_NAME_BESIDE = 7;
const NEXT_LINE_NAME_IN = 34;
const HALF_NAME = 8;
const PAINTED_WIDTH = 2.5;
const LABEL_GAP_AT_TIP = 21;
const MOST_PUSH = 1;
const TOUCH_RADIUS = 23;
const DOT_RADIUS = 9;
const RING_RADIUS = 15;
const PAINT_RADIUS = 4;
const POSTER_TITLE: Point[] = [[0, 2.5], [2, 2.5], [2, 3], [0, 3]];
const POSTER_HILL: Point[] = [[0.7, 0.3], [1.8, 0.3], [1.5, 1.5]];
const POSTER_SUN: Point[] = [[0.25, 1.75], [0.5, 1.5], [0.75, 1.75], [0.5, 2]];
const BENT_LINES_EACH_WAY = 14;
const BENT_LINE_STRENGTH = 0.55;
const STAR = "M0 -9 2.6 -3.2 8.9 -2.8 4.1 1.3 5.6 7.4 0 4.1 -5.6 7.4 -4.1 1.3 -8.9 -2.8 -2.6 -3.2Z";

const whole = ([low, high]: Point) => Array.from({ length: Math.floor(high) - Math.ceil(low) + 1 }, (_, i) => Math.ceil(low) + i + 0);
const signed = (n: number) => String(n).replace("-", "\u2212");

export function Plane({ plane, help, alt, paint = [], between, under, tips = [], choose }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const clip = useId();
  const hold = useRef<Hold>(null);
  const [chosenTip, setChosenTip] = useState(0);
  const active = Math.min(chosenTip, tips.length - 1);
  const unit = Math.min((W - SIDE - EDGE) / (plane.x[1] - plane.x[0]), TALLEST / (plane.y[1] - plane.y[0]));
  const width = unit * (plane.x[1] - plane.x[0]);
  const left = SIDE + (W - SIDE - EDGE - width) / 2;
  const top = EDGE + (plane.names ? NAME_ROOM : 0);
  const height = unit * (plane.y[1] - plane.y[0]);
  const fullHeight = top + height + BOTTOM + (plane.names ? NAME_ROOM : 0);
  const at = ([across, up]: Point): Point => [left + (across - plane.x[0]) * unit, top + (plane.y[1] - up) * unit];
  const [originX, originY] = at([0, 0]);
  const path = (points: Point[]) => points.map((point, i) => `${i ? "L" : "M"}${at(point).map((n) => n.toFixed(1)).join(" ")}`).join("");
  const closed = (points: Point[]) => `${path(points)}Z`;
  const machine = plane.machine && { columns: plane.machine.columns, shift: plane.machine.shift ?? DOES_NOTHING.shift };
  const shapeSize = SIZES[plane.machine?.shape === "square" ? "square" : "poster"];
  const bentLines = machine
    ? whole([-BENT_LINES_EACH_WAY, BENT_LINES_EACH_WAY]).flatMap((n) => [[[n, -BENT_LINES_EACH_WAY], [n, BENT_LINES_EACH_WAY]], [[-BENT_LINES_EACH_WAY, n], [BENT_LINES_EACH_WAY, n]]] as Point[][]).map((ends) => path(ends.map((end) => send(machine, end)))).join("")
    : "";
  const every = NUMBER_STEPS.find((step) => step * unit >= ROOM_FOR_NUMBER) ?? NUMBER_STEPS[NUMBER_STEPS.length - 1];
  const numbers = (range: Point) => whole(range).filter((n) => n !== 0 && n % every === 0);
  const hasCornerNumber = numbers(plane.x)[0] === plane.x[0];

  const pointAt = (e: React.PointerEvent | React.MouseEvent): Point => {
    const box = svg.current!.getBoundingClientRect();
    const scale = W / box.width;
    return snapTo(plane, [((e.clientX - box.left) * scale - left) / unit + plane.x[0], plane.y[1] - ((e.clientY - box.top) * scale - top) / unit]);
  };
  const follow = (e: React.PointerEvent, tip: Tip) => {
    if (!isHeldBy(hold.current, e.pointerId)) return;
    const to = pointAt(e);
    hold.current = carry(hold.current, tip.at, to);
    tip.onMove(to);
  };
  const letGo = (e: React.PointerEvent, tip: Tip) => {
    if (!isHeldBy(hold.current, e.pointerId)) return;
    if (hold.current?.hasMoved) tip.onDrop?.();
    hold.current = null;
  };
  const labelAt = ([across, up]: Point, from: Point, gap = LABEL_GAP): { x: number; y: number; anchor: "start" | "middle" | "end" } => {
    const [x, y] = at([across, up]);
    const [dx, dy] = [across - from[0], from[1] - up];
    const long = Math.hypot(dx, dy) || 1;
    const isUpright = Math.abs(dx) < Math.abs(dy) / 3;
    return { x: x + (dx / long) * gap, y: y + (dy / long) * gap, anchor: isUpright ? "middle" : dx > 0 ? "start" : "end" };
  };
  const inPicture = (x: number, name: string, anchor: "start" | "middle" | "end") => {
    const long = wide(name, 8);
    const start = anchor === "start" ? x : anchor === "end" ? x - long : x - long / 2;
    return x + Math.max(0, 2 - start) - Math.max(0, start + long - (W - 2));
  };
  const sharing = (at: Point) => plane.arrows.filter((arrow) => arrow.t && samePoint(arrow.at, at)).map((arrow) => arrow.t).join(", ");
  const isFirstHere = (i: number) => plane.arrows.findIndex((arrow) => arrow.t && samePoint(arrow.at, plane.arrows[i].at)) === i;
  const nameOf = (point: Point, from: Point, name: string, key: React.Key) => {
    const gap = tips.some((tip) => samePoint(point, tip.at)) ? LABEL_GAP_AT_TIP : LABEL_GAP;
    const { x, y, anchor } = labelAt(point, from, gap);
    const inside = inPicture(x, name, anchor);
    const isPushedBack = Math.abs(inside - x) > MOST_PUSH;
    return <Label key={key} x={inside} y={isPushedBack ? Math.max(gap, at(point)[1] - gap) : y} s={name} anchor={anchor} bold />;
  };
  const nameOfLine = ([start, end]: [Point, Point], name: string, place: number) => {
    const isUpright = start[0] === end[0];
    const [near, far] = isUpright || place % 2 === 0 ? [end, start] : [start, end];
    const [[x, y], [farX, farY]] = [at(near), at(far)];
    const long = Math.hypot(farX - x, farY - y);
    const [alongX, alongY] = [(farX - x) / long, (farY - y) / long];
    const isSteep = Math.abs(alongY) > Math.abs(alongX) / 2;
    const [besideX, besideY] = isSteep ? [Math.abs(alongY), -Math.sign(alongY || 1) * alongX] : [Math.sign(alongX) * alongY, -Math.abs(alongX)];
    const anchor = isSteep ? "start" : "middle";
    const gap = isSteep ? LINE_NAME_BESIDE : LABEL_GAP;
    const along = LINE_NAME_IN + Math.floor(place / 2) * NEXT_LINE_NAME_IN;
    const beside = Math.min(top + height - HALF_NAME, Math.max(HALF_NAME, y + alongY * along + besideY * gap));
    return <Label key={`line ${place}`} x={inPicture(x + alongX * along + besideX * gap, name, anchor)} y={beside} s={name} anchor={anchor} bold />;
  };

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${W} ${fullHeight.toFixed(1)}`}
      className={`${SVG} mx-auto select-none`}
      style={{ maxWidth: WIDEST_ON_SCREEN }}
      role={tips.length || choose ? "group" : "img"}
      aria-label={alt}
      onClick={tips.length ? (e) => { if ((e.target as Element).closest("[data-tip]")) return; tips[active].onMove(pointAt(e)); tips[active].onDrop?.(); e.currentTarget.querySelectorAll<SVGElement>("[data-tip]")[active]?.focus({ preventScroll: true }); } : undefined}
    >
      <clipPath id={clip}>
        <rect x={left - 1} y={top - 1} width={width + 2} height={height + 2} />
      </clipPath>
      <g aria-hidden="true">
        {help >= HELP.grid && (
          <path d={[...whole(plane.x).map((x) => path([[x, plane.y[0]], [x, plane.y[1]]])), ...whole(plane.y).map((y) => path([[plane.x[0], y], [plane.x[1], y]]))].join("")} stroke="var(--line)" strokeWidth="1" />
        )}
        {machine && (
          <g clipPath={`url(#${clip})`}>
            <path d={bentLines} stroke="var(--accent-edge)" strokeWidth="1" opacity={BENT_LINE_STRENGTH} />
          </g>
        )}
        <path d={path([[plane.x[0], 0], [plane.x[1], 0]]) + path([[0, plane.y[0]], [0, plane.y[1]]])} stroke="var(--field)" strokeWidth="1.5" />
        {machine && plane.machine!.shape !== "none" && (
          <g clipPath={`url(#${clip})`}>
            <path d={closed(cornersOf(DOES_NOTHING, ...shapeSize))} fill="none" stroke="var(--field)" strokeWidth="1.5" strokeDasharray="3 4" />
            <path d={closed(cornersOf(machine, ...shapeSize))} fill="var(--accent-soft)" stroke="var(--accent-edge)" strokeWidth="2" strokeLinejoin="round" />
            {plane.machine!.shape === "poster" && [POSTER_TITLE, POSTER_HILL, POSTER_SUN].map((part, i) => <path key={i} d={closed(part.map((corner) => send(machine, corner)))} fill="var(--accent-edge)" />)}
          </g>
        )}
        {help >= HELP.numbers && numbers(plane.x).map((n) => <Label key={n} x={at([n, 0])[0]} y={top + height + 12} s={signed(n)} quiet />)}
        {help >= HELP.numbers && numbers(plane.y).filter((n) => n !== plane.y[0] || !hasCornerNumber).map((n) => <Label key={n} x={left - 6} y={at([0, n])[1]} s={signed(n)} anchor="end" quiet />)}
        {plane.names && <Label x={left + width} y={fullHeight - 9} s={`${plane.names[0]} →`} anchor="end" quiet />}
        {plane.names && <Label x={Math.max(2, left - SIDE)} y={10} s={`↑ ${plane.names[1]}`} anchor="start" quiet />}
        <g clipPath={`url(#${clip})`}>
          {paint.map((point) => <circle key={point.join()} cx={at(point)[0]} cy={at(point)[1]} r={PAINT_RADIUS} fill="var(--accent)" stroke="var(--accent-edge)" strokeWidth="1" />)}
        </g>
        {plane.lines?.map((line, i) => {
          const ends = acrossPicture(plane, line);
          const tone = INK[line.tone ?? "plain"];
          return ends && (
            <g key={i}>
              <path d={path(ends)} stroke={tone.color} strokeWidth={tone.width} strokeDasharray={tone.dash} />
              {line.tone === "active" && <path d={path(ends)} stroke="var(--accent)" strokeWidth={PAINTED_WIDTH} />}
            </g>
          );
        })}
        {under && <g clipPath={`url(#${clip})`}>{under({ at, unit })}</g>}
        {plane.trails.map((trail, i) => <path key={i} d={path(trail)} stroke="var(--field)" strokeWidth="1.5" strokeDasharray="3 5" fill="none" />)}
        {help >= HELP.lines && plane.arrows.map((arrow, i) => !arrow.from && arrow.tone !== "quiet" && <path key={i} d={path([[0, 0], [arrow.at[0], 0], arrow.at])} stroke="var(--text-2)" strokeWidth="1.5" strokeDasharray="2 4" fill="none" />)}
        {between && <path d={path(between)} stroke="var(--text-2)" strokeWidth="2" strokeDasharray="4 3" />}
        <circle cx={originX} cy={originY} r="2.5" fill="var(--field)" />
        {plane.stars.map((star, i) => (
          <path key={i} d={STAR} transform={`translate(${at(star.at).join(" ")})`} fill="var(--surface)" stroke="var(--text)" strokeWidth="1.5" strokeLinejoin="round" />
        ))}
        <g clipPath={`url(#${clip})`}>
          {plane.arrows.map((arrow, i) => {
            const from = arrow.from ?? [0, 0];
            const tone = INK[arrow.tone ?? "plain"];
            if (arrow.at[0] === from[0] && arrow.at[1] === from[1]) return null;
            return (
              <g key={i}>
                <path d={path([from, arrow.at])} stroke={tone.color} strokeWidth={tone.width} strokeDasharray={tone.dash} />
                {arrow.tone === "active" && <path d={path([from, arrow.at])} stroke="var(--accent)" strokeWidth="2.5" />}
                <Head from={at(from)} to={at(arrow.at)} color={tone.color} />
              </g>
            );
          })}
        </g>
        {plane.lines?.map((line, i) => {
          const ends = acrossPicture(plane, line);
          return line.t && ends && nameOfLine(ends, line.t, i);
        })}
        {plane.stars.map((star, i) => star.t && nameOf(star.at, [star.at[0] - 1, star.at[1]], star.t, i))}
        {plane.arrows.map((arrow, i) => arrow.t && !choose?.names.includes(arrow.t) && isFirstHere(i) && nameOf(arrow.at, arrow.from ?? [0, 0], sharing(arrow.at), i))}
      </g>
      {choose?.names.map((name) => {
        const arrow = plane.arrows.find((one) => one.t === name);
        if (!arrow) return null;
        const { x, y } = labelAt(arrow.at, [0, 0]);
        const isChosen = choose.chosen === name;
        return (
          <g key={name} aria-hidden="true" onClick={() => choose.onChoose(name)} className="cursor-pointer">
            <circle cx={x} cy={y} r={TOUCH_RADIUS} fill="transparent" />
            <circle cx={x} cy={y} r="12" fill={isChosen ? "var(--accent)" : "var(--surface)"} stroke={isChosen ? "var(--accent-edge)" : "var(--field)"} strokeWidth="1.5" />
            <Label x={x} y={y} s={name} bold on={isChosen} halo={false} />
          </g>
        );
      })}
      {tips.map((tip, i) => (
        <g
          key={tip.name}
          data-tip
          role="button"
          tabIndex={0}
          aria-label={`${tip.name}: ${whereIs(tip.at, plane.names)}. Move it with the arrow keys.`}
          transform={`translate(${at(tip.at).join(" ")})`}
          className="group cursor-grab touch-none outline-none active:cursor-grabbing"
          onFocus={() => setChosenTip(i)}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            hold.current = grab(hold.current, e.pointerId, e.isPrimary);
            if (!isHeldBy(hold.current, e.pointerId)) return;
            setChosenTip(i);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => follow(e, tip)}
          onPointerUp={(e) => letGo(e, tip)}
          onPointerCancel={(e) => letGo(e, tip)}
          onKeyDown={(e) => {
            const to = steppedBy(plane, tip.at, e.key);
            if (!to || e.altKey || e.ctrlKey || e.metaKey) return;
            e.preventDefault();
            if (samePoint(to, tip.at)) return;
            (tip.onStep ?? tip.onMove)(to);
            tip.onDrop?.();
          }}
        >
          <circle r={TOUCH_RADIUS} fill="transparent" />
          <circle r={RING_RADIUS} fill="none" stroke="var(--focus)" strokeWidth="2.5" className="opacity-0 group-focus-visible:opacity-100" />
          <circle r={DOT_RADIUS} fill={i === active ? "var(--accent)" : "var(--surface)"} stroke="var(--accent-edge)" strokeWidth={i === active ? 1.5 : 3} />
        </g>
      ))}
    </svg>
  );
}
