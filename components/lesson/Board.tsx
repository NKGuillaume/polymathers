"use client";

import { usePathname } from "next/navigation";
import { useId, useReducer, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { angle, cosine, distance, dot, endOf, fits, isMix, mixSteps, movesNow, play, startBoard, type BoardAct, type BoardState } from "@/lib/board";
import type { Board as BoardData } from "@/lib/content/board";
import type { Plane as PlaneData } from "@/lib/content/plane";
import { HELP, HELP_START, useVisit } from "@/lib/help";
import { listOf, type Point } from "@/lib/plane";
import { Plane } from "./Plane";

const signed = (n: number, places = 0) => n.toFixed(places).replace(/^-(?=0(\.0*)?$)/, "").replace("-", "\u2212");
const LAYER = "[grid-area:1/1]";
const SIMILARITY_PLACES = 2;
const DISTANCE_PLACES = 1;

function pictureOf(board: BoardData, state: BoardState): PlaneData {
  const { x, y, names, stars, trails } = board;
  if (!isMix(board)) {
    const main = board.drag ?? 0;
    const [before] = state.added;
    const arrows = board.arrows.map((arrow, i): PlaneData["arrows"][number] => ({ ...arrow, at: state.tips[i], tone: i === main ? "active" : arrow.tone }));
    const chain = before ? [{ at: before, tone: "quiet" as const }, { from: before, at: state.tips[main], tone: "plain" as const }] : [];
    return { x, y, names, stars, trails, arrows: [...chain, ...arrows] };
  }
  const corners = mixSteps(state);
  const legs = corners.slice(1).map((at, i): PlaneData["arrows"][number] => ({ from: corners[i], at, tone: i ? "plain" : "active" }));
  return { x, y, names, stars, trails, arrows: legs };
}

const Fact = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <p className="flex items-baseline justify-between gap-4 border-b border-line py-2 last:border-0">
    <span className="text-small text-text-2">{name}</span>
    <span className="text-right font-semibold tabular-nums">{children}</span>
  </p>
);

function Products({ a, b, names }: { a: Point; b: Point; names: [string, string] }) {
  const products = [a[0] * b[0], a[1] * b[1]];
  const most = Math.max(1, ...products.map(Math.abs));
  return (
    <>
      {products.map((product, i) => (
        <div key={names[i]} className="grid grid-cols-[4.5rem_1fr_6rem] items-center gap-2 py-1.5 text-small">
          <span>{names[i]}</span>
          <div aria-hidden="true" className="relative h-3">
            <span className="absolute inset-y-0 left-1/2 w-[1.5px] bg-text" />
            <span className={`absolute inset-y-0 ${product < 0 ? "right-1/2 origin-right bg-field" : "left-1/2 origin-left border-[1.5px] border-accent-edge bg-accent"} w-1/2 transition-transform duration-(--duration)`} style={{ transform: `scaleX(${Math.abs(product) / most})` }} />
          </div>
          <span className="text-right font-semibold tabular-nums">{`${signed(a[i])} × ${signed(b[i])} = ${signed(product)}`}</span>
        </div>
      ))}
      <Fact name="Added up"><span className="text-heading">{signed(dot(a, b))}</span></Fact>
    </>
  );
}

function Readouts({ board, state }: { board: BoardData; state: BoardState }) {
  const end = endOf(board, state);
  const names = board.names ?? ["across", "up"];
  const against = state.tips[board.against ?? 0];
  const between = angle(end, against);
  const similarity = cosine(end, against);
  const recipe = (amounts: number[]) => amounts.map((amount, i) => `${signed(amount)} ${board.arrows[i].t ?? listOf(state.tips[i])}`).join(", ");
  const facts = {
    list: <Fact name={`${names[0]}, ${names[1]}`}><span className="text-heading">{listOf(end)}</span></Fact>,
    mix: <Fact name="Your mix">{`${state.amounts.map((amount, i) => (state.on[i] ? `${signed(amount)} × ${listOf(state.tips[i])}` : null)).filter(Boolean).join(" + ")} = ${listOf(end)}`}</Fact>,
    products: <Products a={against} b={end} names={names} />,
    angle: <Fact name="Angle between them">{between === null ? "none yet" : `${between}°`}</Fact>,
    distance: <Fact name="Distance, tip to tip">{signed(distance(end, against), DISTANCE_PLACES)}</Fact>,
    cosine: <Fact name="Similarity">{similarity === null ? "none yet" : signed(similarity, SIMILARITY_PLACES)}</Fact>,
    recipes: (
      <div className="py-2 text-small">
        <p>
          Recipes found: <span className="font-semibold tabular-nums">{state.recipes.length}</span>
        </p>
        {state.recipes.map((amounts) => <p key={amounts.join()} className="text-text-2">{recipe(amounts)}</p>)}
      </div>
    ),
  };
  return <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">{board.shows.map((one) => <div key={one}>{facts[one]}</div>)}</div>;
}

function Dials({ board, state, act }: { board: BoardData; state: BoardState; act: (act: BoardAct) => void }) {
  const id = useId();
  const canSwitch = board.switches !== undefined && state.tasksDone >= board.switches;
  return (
    <div className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2">
      {state.amounts.map((amount, i) => {
        const name = `${board.arrows[i].t ?? "Arrow"} ${listOf(state.tips[i])}`;
        return (
          <div key={i} className="flex items-center gap-3">
            <div className={`min-w-0 flex-1 ${state.on[i] ? "" : "opacity-45"}`}>
              <label htmlFor={`${id}-${i}`} className="flex justify-between gap-4 text-small">
                <span>{name}</span>
                <span className="font-semibold tabular-nums">{signed(amount)}</span>
              </label>
              <input id={`${id}-${i}`} type="range" min={state.limits[0]} max={state.limits[1]} step={1} value={amount} disabled={!state.on[i]} aria-valuetext={`${amount} of ${name}`} onChange={(e) => act({ do: "turn", arrow: i, to: Number(e.target.value) })} className="dial w-full" />
            </div>
            {canSwitch && (
              <button type="button" aria-pressed={state.on[i]} onClick={() => act({ do: "switch", arrow: i })} className={`${BUTTON} ${GHOST} min-w-16`}>
                {state.on[i] ? "On" : "Off"}
                <span className="sr-only">: {name}</span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Board({ board, caption, alt }: { board: BoardData; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: BoardState, one: BoardAct | "again"): BoardState => (one === "again" ? { ...startBoard(board), tasksDone: before.tasksDone } : play(board, before, one)), board, startBoard);
  const [tooFar, setTooFar] = useState(false);
  const { tasks } = board;
  const isDone = state.tasksDone >= tasks.length;
  const end = endOf(board, state);
  const main = board.drag ?? 0;
  const change = (one: BoardAct | "again") => {
    setTooFar(false);
    act(one);
  };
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
    <div className="figure w-full max-w-[528px]">
      <div className="mb-4 grid text-ui">
        {[...tasks, null].map((_, i) => <div key={i} aria-hidden="true" className={`${LAYER} invisible`}>{says(i)}</div>)}
        <div role="status" className={`${LAYER} self-end`}>{says(state.tasksDone)}</div>
      </div>
      <Plane
        plane={pictureOf(board, state)}
        help={Math.max(HELP_START, help)}
        alt={alt}
        paint={board.paint ? state.painted : undefined}
        between={board.shows.includes("distance") ? [end, state.tips[board.against ?? 0]] : undefined}
        tip={isMix(board) ? undefined : { at: end, name: board.arrows[main].t ?? "The tip", onMove: (to) => change({ do: "drag", arrow: main, to }) }}
      />
      {!isMix(board) && <Readouts board={board} state={state} />}
      {isMix(board) && <Dials board={board} state={state} act={change} />}
      <div className="mt-3 flex flex-wrap gap-2">
        {movesNow(board, state).map((move) => (
          <button key={move.key} type="button" onClick={() => (fits(board, move, state) ? change({ do: "press", move: move.key }) : setTooFar(true))} className={`${BUTTON} ${GHOST}`}>
            {move.t}
          </button>
        ))}
        <button type="button" onClick={() => change("again")} className={`${BUTTON} border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
          Start again
        </button>
      </div>
      <p role="status" className="text-small empty:hidden">{tooFar ? "That lands outside the picture. Move the tip closer to the middle first." : null}</p>
      {isMix(board) && <Readouts board={board} state={state} />}
      {help >= HELP.lines && !isDone && <p className="mt-3 text-small text-text-2">{board.hints[Math.min(state.tasksDone, board.hints.length - 1)]}</p>}
    </div>
  );
}
