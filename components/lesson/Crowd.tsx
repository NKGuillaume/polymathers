"use client";

import { usePathname } from "next/navigation";
import { useId, useReducer } from "react";
import { BUTTON } from "@/components/ui/styles";
import { CROWD_LOOKS, type Crowd as CrowdData, type CrowdDial, type CrowdLook, type CrowdShows } from "@/lib/content/crowd";
import { CROWD, dialRange, dialStep, dialValue, playCrowd, readCrowd, startCrowd, type CrowdAct, type CrowdState, type People } from "@/lib/crowd";
import { HELP, useVisit } from "@/lib/help";
import { tidy } from "@/lib/plane";
import { Fact, Tasks } from "./Tasks";

const ACROSS = 10;
const PITCH = 22;
const MARK = 14;
const SIDE = ACROSS * PITCH;
const FADED = 0.2;
const CORNER = 2;
const GROUPS = ["both", "onlyA", "onlyB", "neither"] as const;
type Group = (typeof GROUPS)[number];
const IS_A: Record<Group, boolean> = { both: true, onlyA: true, onlyB: false, neither: false };
const IS_B: Record<Group, boolean> = { both: true, onlyA: false, onlyB: true, neither: false };
const isSeen = (group: Group, look: CrowdLook) => look === "all" || (look === "a" ? IS_A : IS_B)[group];

const Person = ({ group, x, y }: { group: Group; x: number; y: number }) => (
  <rect x={x - MARK / 2} y={y - MARK / 2} width={MARK} height={MARK} rx={IS_A[group] ? CORNER : MARK / 2} fill={IS_B[group] ? "var(--accent)" : "var(--surface)"} stroke={IS_B[group] ? "var(--accent-edge)" : "var(--field)"} strokeWidth="1.5" />
);

const percent = (share: number) => `${tidy(share) === Math.round(share) ? "" : "≈ "}${Math.round(share)}%`;
function valueOf(show: CrowdShows, people: People): string {
  const now = readCrowd(people);
  const shareOf = (part: number, whole: number, share: number | null) => (share === null ? "nobody there" : `${part} of ${whole}: ${percent(share)}`);
  switch (show) {
    case "sum": return `${now.a} + ${now.b} = ${now.sum}`;
    case "inside": return shareOf(now.both, now.a, now.inside);
    case "outside": return shareOf(people.onlyB, CROWD - now.a, now.outside);
    case "back": return shareOf(now.both, now.b, now.back);
    default: return `${now[show]} of ${CROWD}`;
  }
}

const dialSays = (people: People, dial: CrowdDial) => `${dialValue(people, dial)}${dial === "inside" || dial === "outside" ? "%" : ""}`;

export function Crowd({ crowd, caption, alt }: { crowd: CrowdData; caption: string; alt: string }) {
  const id = useId();
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: CrowdState, one: CrowdAct) => playCrowd(crowd, before, one), crowd, startCrowd);
  const { groups, dials, looks, shows, tasks, hints } = crowd;
  const { look, tasksDone } = state;
  const counts: Record<Group, number> = { both: state.both, onlyA: state.onlyA, onlyB: state.onlyB, neither: readCrowd(state).neither };
  const people = GROUPS.flatMap((group) => Array<Group>(counts[group]).fill(group));
  const lookNames: Record<CrowdLook, string> = { all: "Everyone", a: looks?.a ?? "", b: looks?.b ?? "" };
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      {looks && (
        <div role="group" aria-label="Whom to look at" className="mb-3 grid grid-cols-3 gap-1 rounded-ui bg-surface-2 p-1">
          {CROWD_LOOKS.map((one) => (
            <button key={one} type="button" aria-pressed={one === look} onClick={() => act({ do: "look", at: one })} className={`min-h-11 rounded-ui border-[1.5px] px-2 text-small font-semibold ${one === look ? "border-field bg-surface" : "border-transparent hover:border-field"}`}>
              {lookNames[one]}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,11fr)_minmax(0,9fr)] items-center gap-4">
        <svg viewBox={`0 0 ${SIDE} ${SIDE}`} className="block h-auto w-full" role="img" aria-label={`${alt} Now: ${GROUPS.map((group) => `${groups[group]}, ${counts[group]}`).join("; ")}.`}>
          {people.map((group, i) => (
            <g key={i} opacity={isSeen(group, look) ? 1 : FADED}>
              <Person group={group} x={((i % ACROSS) + 0.5) * PITCH} y={(Math.floor(i / ACROSS) + 0.5) * PITCH} />
            </g>
          ))}
        </svg>
        <ul className="grid gap-2 text-small" aria-hidden="true">
          {GROUPS.map((group) => (
            <li key={group} className={`flex items-center gap-2 ${isSeen(group, look) ? "" : "text-text-2"}`}>
              <svg viewBox={`0 0 ${PITCH} ${PITCH}`} className="size-5 shrink-0" opacity={isSeen(group, look) ? 1 : FADED}>
                <Person group={group} x={PITCH / 2} y={PITCH / 2} />
              </svg>
              <span className="min-w-0 flex-1 leading-snug">{groups[group]}</span>
              <span className={`tabular-nums ${isSeen(group, look) ? "font-semibold" : ""}`}>{counts[group]}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 rounded-ui bg-surface-2 px-4 py-1">{shows.map(({ value, t }) => <Fact key={value} name={t}>{valueOf(value, state)}</Fact>)}</div>
      <div className="mt-3">
        {dials.map(({ turns, t }) => {
          const [low, high] = dialRange(state, turns);
          return (
            <div key={turns}>
              <label htmlFor={`${id}-${turns}`} className="mt-1 flex justify-between gap-4 text-small">
                <span>{t}</span>
                <span className="font-semibold tabular-nums">{dialSays(state, turns)}</span>
              </label>
              <input id={`${id}-${turns}`} type="range" min={low} max={high} step={dialStep(turns)} value={dialValue(state, turns)} aria-valuetext={dialSays(state, turns)} onChange={(e) => act({ do: "turn", dial: turns, to: Number(e.target.value) })} className="dial w-full" />
            </div>
          );
        })}
      </div>
      <button type="button" onClick={() => act({ do: "again" })} className={`${BUTTON} border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
        Start again
      </button>
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{shows.map(({ value, t }) => `${t}: ${valueOf(value, state)}`).join(". ")}</p>
    </div>
  );
}
