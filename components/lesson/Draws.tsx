"use client";

import { usePathname } from "next/navigation";
import { useReducer } from "react";
import { BUTTON, GHOST } from "@/components/ui/styles";
import type { Draws as DrawsData, DrawsShows } from "@/lib/content/draws";
import { columnsOf, FEWEST_FOR_MIDDLE, isMarked, MOST_DRAWS, playDraws, readDraws, sizesOf, startDraws, truthOf, type DrawsAct, type DrawsState } from "@/lib/draws";
import { HELP, useVisit } from "@/lib/help";
import { tidy } from "@/lib/plane";
import { Fact, Tasks } from "./Tasks";

const WIDTH = 320;
const PLOT_HEIGHT = 120;
const HEAD_ROOM = 20;
const AXIS_ROOM = 24;
const SIDE_ROOM = 16;
const LETTER = 13;
const COLUMN_FILL = 0.84;
const FULL_COLUMN = 8;
const RANGES_SHOWN = 20;
const LABEL_EDGE = 0.25;
const PICKS_SHOWN = 6;
const MOST_COLUMN_LABELS = 7;
const MINUS = "\u2212";
const says = (n: number) => String(tidy(n)).replace("-", MINUS);

function Picture({ board, state, alt }: { board: DrawsData; state: DrawsState; alt: string }) {
  const { axis: [low, high], bin, from, unit } = board;
  const isRanges = from.how === "ranges";
  const edge = isRanges ? 0 : bin / 2;
  const x = (at: number) => SIDE_ROOM + ((Math.min(high, Math.max(low, at)) - low + edge) / (high - low + 2 * edge)) * (WIDTH - 2 * SIDE_ROOM);
  const floor = HEAD_ROOM + PLOT_HEIGHT;
  const columns = isRanges ? [] : columnsOf(board, state.results);
  const tallest = Math.max(FULL_COLUMN, ...columns.map(({ count }) => count));
  const columnWidth = (x(low + bin) - x(low)) * COLUMN_FILL;
  const line = board.line ?? (isRanges ? { at: truthOf(board)!, t: "the truth" } : null);
  const lineShare = line ? (x(line.at) - SIDE_ROOM) / (WIDTH - 2 * SIDE_ROOM) : 0;
  const anchor = lineShare < LABEL_EDGE ? "start" : lineShare > 1 - LABEL_EDGE ? "end" : "middle";
  const columnCount = Math.round((high - low) / bin) + 1;
  const areColumnsLabeled = !isRanges && columnCount <= MOST_COLUMN_LABELS;
  const labeled = areColumnsLabeled ? Array.from({ length: columnCount }, (_, i) => tidy(low + i * bin)) : [low, tidy((low + high) / 2), high];
  const recent = state.results.slice(-RANGES_SHOWN);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${floor + AXIS_ROOM}`} className="block h-auto w-full" role="img" aria-label={alt}>
      <line x1={SIDE_ROOM} x2={WIDTH - SIDE_ROOM} y1={floor} y2={floor} stroke="var(--field)" strokeWidth="1.5" />
      {columns.map(({ at, count, marked }) => {
        const tall = (count / tallest) * PLOT_HEIGHT;
        const markedTall = (marked / tallest) * PLOT_HEIGHT;
        return (
          <g key={at}>
            {count > 0 && <rect x={x(at) - columnWidth / 2} y={floor - tall} width={columnWidth} height={tall} fill="var(--surface)" stroke="var(--field)" />}
            {marked > 0 && <rect x={x(at) - columnWidth / 2} y={floor - markedTall} width={columnWidth} height={markedTall} fill="var(--accent)" stroke="var(--accent-edge)" />}
          </g>
        );
      })}
      {recent.map((result, i) => {
        const y = floor - ((i + 0.5) / RANGES_SHOWN) * PLOT_HEIGHT;
        const isMiss = isRanges && isMarked(board, result);
        return isRanges && (
          <g key={state.results.length - recent.length + i}>
            <line x1={x(result.low!)} x2={x(result.high!)} y1={y} y2={y} stroke={isMiss ? "var(--accent-edge)" : "var(--field)"} strokeWidth={isMiss ? 4 : 1.5} />
            <circle cx={x(result.at)} cy={y} r="2" fill="var(--text)" />
          </g>
        );
      })}
      {line && (
        <>
          <line x1={x(line.at)} x2={x(line.at)} y1={HEAD_ROOM - 2} y2={floor} stroke="var(--text)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x={x(line.at)} y={HEAD_ROOM - 7} textAnchor={anchor} fontSize={LETTER} fill="var(--text)">{line.t}</text>
        </>
      )}
      {labeled.map((at, i) => (
        <text key={at} x={x(at)} y={floor + LETTER + 5} textAnchor={areColumnsLabeled ? "middle" : (["start", "middle", "end"] as const)[i]} fontSize={LETTER} fill="var(--text-2)">
          {says(at)}{unit ?? ""}
        </text>
      ))}
    </svg>
  );
}

function valueOf(board: DrawsData, state: DrawsState, show: DrawsShows): string {
  const now = readDraws(board, state);
  const withUnit = (n: number) => `${says(n)}${board.unit ?? ""}`;
  const last = state.results.at(-1);
  if (!last) return "nothing yet";
  switch (show) {
    case "draws": return now.draws.toLocaleString("en-US");
    case "marked": return `${now.markedCount} of ${now.draws}: ${tidy(now.marked!)}%`;
    case "average": return withUnit(now.average!);
    case "spread": return now.spread === undefined ? "needs two" : withUnit(now.spread);
    case "middle": return now.middle ? `${withUnit(now.middle[0])} to ${withUnit(now.middle[1])}` : `after ${FEWEST_FOR_MIDDLE} draws`;
    case "last": {
      if (last.low !== undefined) return `${withUnit(last.low)} to ${withUnit(last.high!)}`;
      if (board.from.how === "shuffle") return `${says(state.lastPicked[1])} ${MINUS} ${says(state.lastPicked[0])} = ${withUnit(last.at)}`;
      return state.size > 1 && state.size <= PICKS_SHOWN ? `${state.lastPicked.map(says).join(", ")}: ${withUnit(last.at)}` : withUnit(last.at);
    }
  }
}

export function Draws({ board, caption, alt }: { board: DrawsData; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: DrawsState, one: DrawsAct) => playDraws(board, before, one), board, startDraws);
  const { press, shows, tasks, hints, sizeName } = board;
  const sizes = sizesOf(board);
  const facts = shows.map(({ value, t }) => ({ value, t, text: valueOf(board, state, value) }));
  const isFull = state.results.length >= MOST_DRAWS;
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={state.tasksDone} />
      {sizes.length > 1 && (
        <div className="mb-3">
          <p className="mb-1 text-small text-text-2">{sizeName}</p>
          <div role="group" aria-label={sizeName} className="grid auto-cols-fr grid-flow-col gap-1 rounded-ui bg-surface-2 p-1">
            {sizes.map((one) => (
              <button key={one} type="button" aria-pressed={one === state.size} onClick={() => act({ do: "size", to: one })} className={`min-h-11 rounded-ui border-[1.5px] px-2 text-small font-semibold tabular-nums ${one === state.size ? "border-field bg-surface" : "border-transparent hover:border-field"}`}>
                {one}
              </button>
            ))}
          </div>
        </div>
      )}
      <Picture board={board} state={state} alt={alt} />
      <div className="mt-2 rounded-ui bg-surface-2 px-4 py-1">{facts.map(({ value, t, text }) => <Fact key={value} name={t}>{text}</Fact>)}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {press.map(({ times, t }) => (
          <button key={t} type="button" aria-disabled={isFull} onClick={() => act({ do: "draw", times })} className={`${BUTTON} ${GHOST} flex-1`}>
            {t}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => act({ do: "again" })} className={`${BUTTON} mt-1 border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
        Start again
      </button>
      {help >= HELP.lines && state.tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(state.tasksDone, hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{facts.map(({ t, text }) => `${t}: ${text}`).join(". ")}</p>
    </div>
  );
}
