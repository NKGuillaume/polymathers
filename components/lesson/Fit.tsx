"use client";

import { usePathname } from "next/navigation";
import { useReducer } from "react";
import { BUTTON } from "@/components/ui/styles";
import type { FitBoard, FitDrag } from "@/lib/content/fit";
import { playFit, readFit, readLine, startFit, type FitAct, type FitState, type Line } from "@/lib/fit";
import { HELP, useVisit } from "@/lib/help";
import { tidy, type Point } from "@/lib/plane";
import { Plane, type Placing } from "./Plane";
import { Fact, Tasks } from "./Tasks";

const DOT_RADIUS = 6;
const shown = (n: number) => String(tidy(n)).replace("-", "\u2212");
const saysLine = ({ slope, start }: Line, [across, up]: [string, string]) => `${up} = ${shown(slope)} × ${across} ${tidy(start) < 0 ? "\u2212" : "+"} ${shown(Math.abs(start))}`;
const PART_NAMES: Record<FitDrag, string> = { from: "Left end", to: "Right end", dot: "The dot" };

function Readouts({ board, state }: { board: FitBoard; state: FitState }) {
  const { line, misses, total, reads } = readFit(board, state);
  const facts = {
    line: <Fact name="The line">{saysLine(line, board.names)}</Fact>,
    misses: <Fact name="Misses, left to right">{misses.map(shown).join(", ")}</Fact>,
    total: <Fact name="All squares together"><span className="text-heading">{shown(total)}</span></Fact>,
    reads: <Fact name={`At ${shown(board.readAt ?? 0)} ${board.names[0]}, the line says`}><span className="text-heading">{shown(reads)}</span></Fact>,
  };
  return <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">{board.shows.map((one) => <div key={one}>{facts[one]}</div>)}</div>;
}

export function Fit({ board, caption, alt }: { board: FitBoard; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: FitState, one: FitAct) => playFit(board, before, one), board, startFit);
  const { x, y, names, drag, tasks, hints, readAt, shows } = board;
  const { dots, tasksDone } = state;
  const { line, misses, total, reads } = readFit(board, state);
  const spots: Record<FitDrag, Point> = { from: [board.line?.from[0] ?? 0, state.from], to: [board.line?.to[0] ?? 0, state.to], dot: dots[board.dot ?? 0] };
  const largestMissFirst = dots.map((_, i) => i).toSorted((i, j) => Math.abs(misses[j]) - Math.abs(misses[i]));
  const drawn = ({ at, unit }: Placing) => (
    <>
      {largestMissFirst.map((i) => {
        const side = Math.abs(misses[i]) * unit;
        const [left, dotY] = at(dots[i]);
        return <rect key={i} x={dots[i][0] + Math.abs(misses[i]) > x[1] ? left - side : left} y={misses[i] > 0 ? dotY : dotY - side} width={side} height={side} fill="var(--wrong-soft)" stroke="var(--wrong)" strokeWidth="1.5" />;
      })}
      <path d={`M${at([x[0], readLine(line, x[0])]).join(" ")}L${at([x[1], readLine(line, x[1])]).join(" ")}`} stroke="var(--accent-edge)" strokeWidth="3" />
      {readAt !== undefined && <path d={`M${at([readAt, 0]).join(" ")}L${at([readAt, reads]).join(" ")}`} stroke="var(--text-2)" strokeWidth="1.5" strokeDasharray="2 4" />}
      {readAt !== undefined && <circle cx={at([readAt, reads])[0]} cy={at([readAt, reads])[1]} r={DOT_RADIUS} fill="var(--surface)" stroke="var(--accent-edge)" strokeWidth="2.5" />}
      {dots.map((point, i) => <circle key={i} cx={at(point)[0]} cy={at(point)[1]} r={DOT_RADIUS} fill="var(--text)" />)}
    </>
  );
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      <Plane
        plane={{ x, y, names, arrows: [], stars: [], trails: [] }}
        help={HELP.numbers}
        alt={alt}
        under={drawn}
        tips={drag.map((part) => ({ at: spots[part], name: part === "dot" ? (board.dots[board.dot ?? 0].t ?? PART_NAMES.dot) : PART_NAMES[part], onMove: (to: Point) => act({ do: "drag", part, to }), onDrop: () => act({ do: "drop" }) }))}
      />
      <button type="button" onClick={() => act({ do: "again" })} className={`${BUTTON} mt-3 border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
        Start again
      </button>
      <Readouts board={board} state={state} />
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{[saysLine(line, names), ...(shows.includes("total") ? [`All squares together: ${shown(total)}`] : []), ...(shows.includes("reads") ? [`At ${shown(readAt ?? 0)} ${names[0]}, the line says ${shown(reads)}`] : [])].join(". ")}</p>
    </div>
  );
}
