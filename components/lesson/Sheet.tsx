"use client";

import { usePathname } from "next/navigation";
import { useReducer } from "react";
import { BUTTON, GHOST } from "@/components/ui/styles";
import type { Cell, Sheet as SheetData } from "@/lib/content/sheet";
import { HELP, useVisit } from "@/lib/help";
import { NEW_SHEET, playSheet, type SheetAct, type SheetState } from "@/lib/sheet";
import { Fact, Tasks } from "./Tasks";

const MONO = "font-[ui-monospace,Consolas,monospace]";

export function Sheet({ sheet, caption, alt }: { sheet: SheetData; caption: string; alt: string }) {
  const { help } = useVisit(usePathname());
  const [{ isFlipped, cell, tasksDone }, act] = useReducer((before: SheetState, one: SheetAct) => playSheet(sheet, before, one), NEW_SHEET);
  const { tasks, hints, cells } = sheet;
  const name = isFlipped ? `${sheet.name}.T` : sheet.name;
  const down = isFlipped ? sheet.columns : sheet.rows;
  const across = isFlipped ? sheet.rows : sheet.columns;
  const cellAt = (row: number, column: number): Cell => (isFlipped ? [column, row] : [row, column]);
  const [row, column] = cell ? cellAt(...cell) : [];
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      <table aria-label={alt} className="w-full border-separate border-spacing-1 text-center tabular-nums">
        <thead>
          <tr>
            <td />
            {across.map((label) => <th key={label} scope="col" className="px-1 pb-1 align-bottom text-label font-semibold wrap-anywhere">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {down.map((label, r) => (
            <tr key={label}>
              <th scope="row" className="pr-2 text-left text-label font-semibold wrap-anywhere">{label}</th>
              {across.map((_, c) => {
                const here = cellAt(r, c);
                const isTapped = cell?.join() === here.join();
                return (
                  <td key={c}>
                    <button type="button" aria-pressed={isTapped} onClick={() => act({ do: "tap", cell: here })} className={`min-h-11 w-full min-w-11 rounded-ui border-[1.5px] font-semibold ${isTapped ? "border-accent-edge bg-accent text-on-accent" : "border-field bg-surface hover:bg-surface-2"}`}>
                      {cells[here[0]][here[1]]}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={() => act({ do: "flip" })} className={`${BUTTON} ${GHOST} mt-3`}>
        {isFlipped ? "Flip it back" : "Flip the table"}
      </button>
      <div role="status" className="mt-4 rounded-ui bg-surface-2 px-4 py-1">
        <Fact name="Shape: rows, columns"><span className={MONO}>{`${name}.shape = (${down.length}, ${across.length})`}</span></Fact>
        <Fact name="The number you tapped"><span className={MONO}>{cell ? `${name}[${row}][${column}] = ${cells[cell[0]][cell[1]]}` : "none yet"}</span></Fact>
      </div>
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
    </div>
  );
}
