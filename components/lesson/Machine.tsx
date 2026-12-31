"use client";

import { usePathname } from "next/navigation";
import { useReducer, useState } from "react";
import { BUTTON, GHOST } from "@/components/ui/styles";
import type { MachineBoard, MachineDrag } from "@/lib/content/machine";
import type { Plane as PlaneData } from "@/lib/content/plane";
import { HELP, HELP_START, useVisit } from "@/lib/help";
import { landing, machineMovesNow, playMachine, startMachine, staysInPicture, wholeMachine, type MachineAct, type MachineState } from "@/lib/machine";
import { areaOf } from "@/lib/matrix";
import { listOf, tidy, type Point } from "@/lib/plane";
import { Plane } from "./Plane";
import { Fact, Tasks } from "./Tasks";

const TOO_FAR = "That lands outside the picture. Press another button first, or start again.";
const STUCK = "No way back: different spots landed on the same spot, so nothing says where each one came from. Start again to get the picture back.";
const TIP_NAMES: Record<Exclude<MachineDrag, "arrow">, string> = { first: "1st", second: "2nd", middle: "middle" };

const inside = ({ x, y }: MachineBoard, [across, up]: Point) => across >= x[0] && across <= x[1] && up >= y[0] && up <= y[1];
const plus = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const shown = (n: number) => String(tidy(n)).replace("-", "\u2212");

function pictureOf(board: MachineBoard, state: MachineState): PlaneData {
  const { x, y, names, stars, shape } = board;
  const { columns, shift } = wholeMachine(board, state);
  const ends = board.before ? state.machine.columns : columns;
  const landingSpots = ends.map((end, i): PlaneData["arrows"][number] => ({ from: shift, at: plus(shift, end), t: i ? TIP_NAMES.second : TIP_NAMES.first, tone: i ? "plain" : "active" }));
  const lands = landing(board, state);
  const arrows: PlaneData["arrows"] = board.arrow ? [{ at: state.arrow, t: board.arrow.t, tone: "active" }, { at: lands, t: "lands", tone: "plain" }] : landingSpots;
  return { x, y, names, stars, trails: [], machine: { columns, shift, shape }, arrows: arrows.map((arrow) => (inside(board, arrow.at) ? arrow : { ...arrow, t: undefined })) };
}

function saysNow(board: MachineBoard, state: MachineState) {
  const { columns, shift } = state.machine;
  const isMoving = board.drag.includes("middle") || board.moves.some((move) => move.shift);
  const arrow = board.arrow ? [`${listOf(state.arrow)} lands on ${listOf(landing(board, state))}`] : [];
  const middle = isMoving ? [`Middle ${listOf(shift)}`] : [];
  const area = board.shows.includes("area") ? [`Area ${shown(areaOf(state.machine))}`] : [];
  return [`First column ${listOf(columns[0])}, second column ${listOf(columns[1])}`, ...middle, ...arrow, ...area].join(". ");
}

function Matrix({ board, state }: { board: MachineBoard; state: MachineState }) {
  const { columns, shift } = state.machine;
  const all = board.hasExtraOne ? [...columns, shift] : columns;
  const heads = ["1st", "2nd", "middle"];
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-line py-2 last:border-0">
      <span className="text-small text-text-2">{board.before ? "Your undo machine" : "The matrix"}</span>
      <table className="text-center font-semibold tabular-nums">
        <thead>
          <tr>{all.map((_, i) => <th key={i} scope="col" className="px-2 pb-1 text-label font-normal text-text-2">{heads[i]}</th>)}</tr>
        </thead>
        <tbody>
          {[0, 1].map((row) => <tr key={row}>{all.map((column, i) => <td key={i} className={`min-w-11 border-x border-line px-3 py-0.5 ${i ? "" : "bg-accent-soft"}`}>{shown(column[row])}</td>)}</tr>)}
          {board.hasExtraOne && <tr className="text-text-2">{["0", "0", "1"].map((entry, i) => <td key={i} className="min-w-11 border-x border-line px-3 py-0.5">{entry}</td>)}</tr>}
        </tbody>
      </table>
    </div>
  );
}

function Readouts({ board, state }: { board: MachineBoard; state: MachineState }) {
  const area = areaOf(state.machine);
  const facts = {
    matrix: <Matrix board={board} state={state} />,
    area: <Fact name={area < 0 ? "Area, flipped over" : "Area"}><span className="text-heading">{shown(area)}</span></Fact>,
    lands: <Fact name={`${listOf(state.arrow)} lands on`}><span className="text-heading">{listOf(landing(board, state))}</span></Fact>,
  };
  return <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">{board.shows.map((one) => <div key={one}>{facts[one]}</div>)}</div>;
}

export function Machine({ board, caption, alt }: { board: MachineBoard; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: MachineState, one: MachineAct) => playMachine(board, before, one), board, startMachine);
  const [isTooFar, setTooFar] = useState(false);
  const { machine, arrow, tasksDone, isStuck } = state;
  const change = (one: MachineAct) => {
    setTooFar(false);
    act(one);
  };
  const spots: Record<MachineDrag, Point> = { first: plus(machine.shift, machine.columns[0]), second: plus(machine.shift, machine.columns[1]), middle: machine.shift, arrow };
  const tips = board.drag.map((part) => ({
    at: spots[part],
    name: part === "arrow" ? board.arrow!.t : `${TIP_NAMES[part]}${part === "middle" ? "" : " landing spot"}`,
    onMove: (to: Point) => change({ do: "drag", part, to: part === "first" || part === "second" ? [to[0] - machine.shift[0], to[1] - machine.shift[1]] : to }),
    onDrop: () => act({ do: "drop" }),
  }));
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={board.tasks} done={tasksDone} />
      <Plane plane={pictureOf(board, state)} help={Math.max(HELP_START, help)} alt={alt} tips={tips} />
      <div className="mt-3 flex flex-wrap gap-2">
        {machineMovesNow(board, state).map((move) => (
          <button key={move.key} type="button" aria-disabled={move.undo && !state.earlier.length} onClick={() => (staysInPicture(board, state, move) ? change({ do: "press", move: move.key }) : setTooFar(true))} className={`${BUTTON} ${GHOST}`}>
            {move.t}
          </button>
        ))}
        <button type="button" onClick={() => change({ do: "again" })} className={`${BUTTON} border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
          Start again
        </button>
      </div>
      <p role="status" className="mt-2 text-small empty:hidden">{isTooFar ? TOO_FAR : isStuck ? STUCK : null}</p>
      <Readouts board={board} state={state} />
      {help >= HELP.lines && tasksDone < board.tasks.length && <p className="mt-3 text-small text-text-2">{board.hints[Math.min(tasksDone, board.hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{saysNow(board, state)}</p>
    </div>
  );
}
