"use client";

import { usePathname } from "next/navigation";
import { useReducer } from "react";
import { BUTTON } from "@/components/ui/styles";
import type { Plane as PlaneData } from "@/lib/content/plane";
import type { ShadowBoard, ShadowDrag } from "@/lib/content/shadow";
import { HELP, useVisit } from "@/lib/help";
import { listOf, tidy, type Point } from "@/lib/plane";
import { playShadow, readShadow, startShadow, type ShadowAct, type ShadowState } from "@/lib/shadow";
import { Plane, type Placing } from "./Plane";
import { Fact, Tasks } from "./Tasks";

const FOOT_RADIUS = 6;
const DOT_RADIUS = 5;
const DECIMALS_SHOWN = 1;
const shown = (n: number) => String(tidy(n)).replace("-", "\u2212");
const asPath = (points: Point[]) => points.map((point, i) => `${i ? "L" : "M"}${point.map((n) => n.toFixed(DECIMALS_SHOWN)).join(" ")}`).join("");

function Split({ kept, lost }: { kept: number; lost: number }) {
  const all = kept + lost || 1;
  return (
    <>
      {[["Kept, squared", kept, "border-accent-edge bg-accent"], ["Lost, squared", lost, "border-field bg-field"]].map(([name, amount, look]) => (
        <div key={name} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-2 py-1.5 text-small">
          <span>{name}</span>
          <span aria-hidden="true" className={`h-3 origin-left border-[1.5px] transition-transform duration-(--duration) ${look}`} style={{ transform: `scaleX(${Number(amount) / all})` }} />
          <span className="text-right font-semibold tabular-nums">{shown(Number(amount))}</span>
        </div>
      ))}
    </>
  );
}

function Readouts({ board, state }: { board: ShadowBoard; state: ShadowState }) {
  const { feet, left, kept, lost, check } = readShadow(board, state);
  const facts = {
    foot: <Fact name="Spot on the line"><span className="text-heading">{listOf(feet[0])}</span></Fact>,
    left: <Fact name="Left over">{listOf(left[0])}</Fact>,
    square: <Fact name="Left over, length squared">{shown(lost)}</Fact>,
    check: <Fact name={`${listOf(left[0])} · ${listOf(state.line)}`}>{shown(check)}</Fact>,
    split: <Split kept={kept} lost={lost} />,
  };
  return <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">{board.shows.map((one) => <div key={one}>{facts[one]}</div>)}</div>;
}

export function Shadow({ board, caption, alt }: { board: ShadowBoard; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: ShadowState, one: ShadowAct) => playShadow(board, before, one), board, startShadow);
  const { x, y, names, dots, drag, tasks, hints } = board;
  const { dots: points, line, tasksDone } = state;
  const { feet, left, kept, lost } = readShadow(board, state);
  const isOne = points.length === 1;
  const dotName = dots[0].t ?? "The arrow";
  const far = x[1] - x[0] + y[1] - y[0];
  const plane: PlaneData = { x, y, names, stars: [], trails: [], arrows: [...(isOne ? [{ at: points[0], t: dots[0].t }] : []), ...(drag.includes("line") || drag.includes("foot") ? [] : [{ at: line, t: "the line", tone: "quiet" as const }])] };
  const tipFor: Record<ShadowDrag, { at: Point; name: string }> = { foot: { at: feet[0], name: "The spot on the line" }, dot: { at: points[0], name: dotName }, line: { at: line, name: "The line" } };
  const drawn = ({ at }: Placing) => (
    <>
      <path d={asPath([at([-far * line[0], -far * line[1]]), at([far * line[0], far * line[1]])])} stroke="var(--accent-edge)" strokeWidth="2" />
      {points.map((point, i) => (
        <g key={i}>
          <path d={asPath([at(point), at(feet[i])])} stroke="var(--wrong)" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={at(feet[i])[0]} cy={at(feet[i])[1]} r={FOOT_RADIUS} fill="var(--accent)" stroke="var(--accent-edge)" strokeWidth="1.5" />
          {!isOne && <circle cx={at(point)[0]} cy={at(point)[1]} r={DOT_RADIUS} fill="var(--text)" />}
        </g>
      ))}
    </>
  );
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      <Plane
        plane={plane}
        help={HELP.numbers}
        alt={alt}
        under={drawn}
        tips={drag.map((part) => ({ ...tipFor[part], onMove: (to: Point) => act({ do: "drag", part, to }), onDrop: () => act({ do: "drop" }), ...(part === "foot" && { onStep: (toward: Point) => act({ do: "step", toward }) }) }))}
      />
      <button type="button" onClick={() => act({ do: "again" })} className={`${BUTTON} mt-3 border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
        Start again
      </button>
      <Readouts board={board} state={state} />
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{isOne ? `${dotName} ${listOf(points[0])}, line toward ${listOf(line)}, spot on the line ${listOf(feet[0])}. Left over ${listOf(left[0])}, length squared ${shown(lost)}` : `Line toward ${listOf(line)}. Kept ${shown(kept)}, lost ${shown(lost)}`}</p>
    </div>
  );
}
