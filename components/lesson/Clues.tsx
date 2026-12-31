"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { usePathname } from "next/navigation";
import { useReducer, useState } from "react";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { answersOf, canTurn, cluesMovesNow, cluesNow, dialsNow, givenBy, isOn, playClues, rankOf, startClues, staysReadable, type Answers, type CluesAct, type CluesState, type Line } from "@/lib/clues";
import type { CluesBoard } from "@/lib/content/clues";
import type { Plane as PlaneData, Tone } from "@/lib/content/plane";
import { HELP, HELP_START, useVisit } from "@/lib/help";
import { acrossPicture, listOf, tidy } from "@/lib/plane";
import { Plane } from "./Plane";
import { Fact, Tasks } from "./Tasks";

const LINE_TONES: Tone[] = ["active", "plain", "good"];
const ANSWERS_SAY: Record<Answers, string> = { none: "no spot at all", one: "exactly one spot", many: "endlessly many" };
const TOO_FAR = "That line would leave the picture. Take another step first, or start again.";
const shown = (n: number) => String(tidy(n)).replace("-", "\u2212");

function pictureOf(board: CluesBoard, state: CluesState): PlaneData {
  const { x, y, names } = board;
  const lines = cluesNow(board, state).flatMap(({ t, line, place }) => (acrossPicture(board, line) ? [{ ...line, t, tone: LINE_TONES[place] }] : []));
  return { x, y, names, arrows: [], stars: [], trails: [], lines };
}

function saysNow(board: CluesBoard, state: CluesState) {
  const clues = cluesNow(board, state);
  const [across, up] = board.names ?? ["across", "up"];
  const lines = clues.map((clue) => clue.line);
  const equations = clues.map(({ t, line }) => `${t}: ${shown(line.x)} × ${across} + ${shown(line.y)} × ${up} = ${shown(line.is)}`);
  const fitting = clues.filter(({ line }) => isOn(line, state.spot)).map((clue) => clue.t);
  const spot = board.spot ? [`${board.spot.t} at ${listOf(state.spot)} fits ${fitting.join(" and ") || "none of them"}`] : [];
  const answers = board.shows.includes("answers") ? [`Spots that fit: ${ANSWERS_SAY[answersOf(lines)]}`] : [];
  const rank = board.shows.includes("rank") ? [`Rank ${rankOf(lines)}`] : [];
  return [...equations, ...spot, ...answers, ...rank].join(". ");
}

function Check({ name, line, spot }: { name: string; line: Line; spot: CluesState["spot"] }) {
  const fits = isOn(line, spot);
  return (
    <Fact name={name}>
      <span className="inline-flex items-center gap-2">
        {`${shown(line.x)} × ${shown(spot[0])} + ${shown(line.y)} × ${shown(spot[1])} = ${shown(givenBy(line, spot))}`}
        {fits ? <CheckIcon size={20} weight="bold" aria-label="fits" className="shrink-0 text-good" /> : <span className="font-normal text-text-2">not {shown(line.is)}</span>}
      </span>
    </Fact>
  );
}

function RowTable({ clues, names }: { clues: ReturnType<typeof cluesNow>; names: [string, string] }) {
  return (
    <table className="my-2 w-full text-center font-semibold tabular-nums">
      <thead>
        <tr className="text-label text-text-2">{["", ...names, "is"].map((head, i) => <th key={i} scope="col" className="px-2 pb-1 font-normal">{head || <span className="sr-only">row</span>}</th>)}</tr>
      </thead>
      <tbody>
        {clues.map(({ t, line }) => (
          <tr key={t} className="border-t border-line">
            <th scope="row" className="px-2 py-2 text-left text-small font-normal text-text-2">{t}</th>
            <td className="px-2 text-heading">{shown(line.x)}</td>
            <td className="px-2 text-heading">{shown(line.y)}</td>
            <td className="border-l border-line px-2 text-heading">{shown(line.is)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Readouts({ board, state }: { board: CluesBoard; state: CluesState }) {
  const clues = cluesNow(board, state);
  const lines = clues.map((clue) => clue.line);
  const facts = {
    checks: clues.map(({ t, line }) => <Check key={t} name={t} line={line} spot={state.spot} />),
    answers: <Fact name="Spots that fit"><span className="text-heading">{ANSWERS_SAY[answersOf(lines)]}</span></Fact>,
    rank: <Fact name="Rank"><span className="text-heading">{rankOf(lines)}</span></Fact>,
    table: <RowTable clues={clues} names={board.names ?? ["across", "up"]} />,
  };
  return <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">{board.shows.map((one) => <div key={one}>{facts[one]}</div>)}</div>;
}

export function Clues({ board, caption, alt }: { board: CluesBoard; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: CluesState, one: CluesAct) => playClues(board, before, one), board, startClues);
  const [isTooFar, setTooFar] = useState(false);
  const { tasksDone, spot, lines } = state;
  const change = (one: CluesAct) => {
    setTooFar(false);
    act(one);
  };
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={board.tasks} done={tasksDone} />
      <Plane plane={pictureOf(board, state)} help={Math.max(HELP_START, help)} alt={alt} tips={board.spot ? [{ at: spot, name: board.spot.t, onMove: (to) => change({ do: "drag", to }), onDrop: () => act({ do: "drop" }) }] : []} />
      {dialsNow(board, state).map((dial) => {
        const { place, clue, part, t } = dial;
        return (
          <div key={place} role="group" aria-label={t} className="mt-3 flex items-center gap-3">
            <span className="flex-1 text-small">{t}</span>
            <button type="button" aria-disabled={!canTurn(state, dial, -1)} aria-label={`Less: ${t}`} onClick={() => change({ do: "turn", dial: place, by: -1 })} className={`${BUTTON} ${GHOST} min-w-11`}>{"\u2212"}</button>
            <span className="min-w-8 text-center text-heading font-semibold tabular-nums">{shown(lines[clue][part])}</span>
            <button type="button" aria-disabled={!canTurn(state, dial, 1)} aria-label={`More: ${t}`} onClick={() => change({ do: "turn", dial: place, by: 1 })} className={`${BUTTON} ${GHOST} min-w-11`}>+</button>
          </div>
        );
      })}
      <div className="mt-3 flex flex-wrap gap-2">
        {cluesMovesNow(board, state).map((move) => <button key={move.key} type="button" onClick={() => (staysReadable(board, state, move) ? change({ do: "press", move: move.key }) : setTooFar(true))} className={`${BUTTON} ${GHOST}`}>{move.t}</button>)}
        <button type="button" onClick={() => change({ do: "again" })} className={`${BUTTON} border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>Start again</button>
      </div>
      <p role="status" className="mt-2 text-small empty:hidden">{isTooFar ? TOO_FAR : null}</p>
      <Readouts board={board} state={state} />
      {help >= HELP.lines && tasksDone < board.tasks.length && <p className="mt-3 text-small text-text-2">{board.hints[Math.min(tasksDone, board.hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{saysNow(board, state)}</p>
    </div>
  );
}
