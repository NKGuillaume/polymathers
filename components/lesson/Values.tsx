"use client";

import { usePathname } from "next/navigation";
import { useId, useReducer } from "react";
import { BUTTON } from "@/components/ui/styles";
import type { Values as ValuesData, ValuesShows } from "@/lib/content/values";
import { HELP, useVisit } from "@/lib/help";
import { tidy } from "@/lib/plane";
import { playValues, readValues, startValues, type ValuesAct, type ValuesState } from "@/lib/values";
import { Fact, Tasks } from "./Tasks";

const THUMB = 24;
const PERCENT = 100;
const MINUS = "\u2212";
const says = (n: number) => String(tidy(n)).replace("-", MINUS);
const about = (n: number) => `${tidy(n) === n ? "" : "≈ "}${says(n)}`;

export function Values({ board, caption, alt }: { board: ValuesData; caption: string; alt: string }) {
  const id = useId();
  const { help } = useVisit(usePathname());
  const [state, act] = useReducer((before: ValuesState, one: ValuesAct) => playValues(board, before, one), board, startValues);
  const { range: [low, high], step, unit, rows, lines, shows, tasks, hints } = board;
  const { values, tasksDone } = state;
  const now = readValues(board, values);
  const withUnit = (text: string) => (unit ? `${text} ${unit}` : text);
  const across = (value: number) => {
    const share = (Math.min(high, Math.max(low, value)) - low) / (high - low);
    return `calc(${THUMB / 2}px + ${share} * (100% - ${THUMB}px))`;
  };
  const valueOf = (show: ValuesShows) => (show === "mean" ? `${says(now.total)} ÷ ${now.count} ${tidy(now.mean) === now.mean ? "=" : "≈"} ${says(now.mean)}` : show === "variance" ? about(now.variance) : withUnit(about(now[show])));
  const facts = shows.map(({ value, t }) => ({ value, t, text: valueOf(value) }));
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      <div role="group" aria-label={`${alt} ${facts.map(({ t, text }) => `${t}: ${text}`).join(". ")}.`} className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)_auto] items-center gap-x-3">
        {lines.length > 0 && (
          <div aria-hidden="true" className="pointer-events-none relative h-full" style={{ gridColumn: 2, gridRow: `1 / span ${rows.length}` }}>
            {lines.includes("band") && <span className="absolute inset-y-0 bg-surface-2" style={{ left: across(now.mean - now.spread), right: `calc(${PERCENT}% - ${across(now.mean + now.spread)})` }} />}
            {lines.includes("mean") && <span className="absolute inset-y-0 w-0 -translate-x-1/2 border-l-2 border-text" style={{ left: across(now.mean) }} />}
            {lines.includes("median") && <span className="absolute inset-y-0 w-0 -translate-x-1/2 border-l-2 border-dashed border-text-2" style={{ left: across(now.median) }} />}
          </div>
        )}
        {rows.map((row, at) => (
          <div key={row.t} className="contents">
            <label htmlFor={`${id}-${at}`} className="text-small leading-snug" style={{ gridColumn: 1, gridRow: at + 1 }}>
              {row.t}
            </label>
            <input id={`${id}-${at}`} type="range" min={low} max={high} step={step} value={values[at]} disabled={row.isFixed} aria-valuetext={withUnit(says(values[at]))} onChange={(e) => act({ do: "move", row: at, to: Number(e.target.value) })} className={`dial relative w-full ${row.isFixed ? "opacity-50" : ""}`} style={{ gridColumn: 2, gridRow: at + 1 }} />
            <span className="min-w-8 text-right text-small font-semibold tabular-nums" aria-hidden="true" style={{ gridColumn: 3, gridRow: at + 1 }}>
              {says(values[at])}
            </span>
          </div>
        ))}
      </div>
      {lines.length > 0 && (
        <p aria-hidden="true" className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-small text-text-2">
          {lines.includes("mean") && <span><span className="mr-2 inline-block h-5 border-l-2 border-text align-middle" />Mean</span>}
          {lines.includes("median") && <span><span className="mr-2 inline-block h-5 border-l-2 border-dashed border-text-2 align-middle" />Median</span>}
          {lines.includes("band") && <span><span className="mr-2 inline-block size-3 border border-field bg-surface-2 align-middle" />One standard deviation each way</span>}
        </p>
      )}
      <div className="mt-3 rounded-ui bg-surface-2 px-4 py-1">{facts.map(({ value, t, text }) => <Fact key={value} name={t}>{text}</Fact>)}</div>
      <button type="button" onClick={() => act({ do: "again" })} className={`${BUTTON} mt-1 border-transparent px-2 text-text-2 underline hover:bg-surface-2`}>
        Start again
      </button>
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
      <p className="sr-only" role="status">{facts.map(({ t, text }) => `${t}: ${text}`).join(". ")}</p>
    </div>
  );
}
