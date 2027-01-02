"use client";

import { useState } from "react";
import { controls, runDesk } from "@/lib/front-desk";
import { BUTTON, PRIMARY } from "@/components/ui/styles";

const sources = [
  ["Transcript guide", "https://www.bu.edu/reg/academics/transcripts/"],
  ["Enrollment guide", "https://www.bu.edu/reg/students/proof-of-enrollment/"],
];

export function FrontDesk() {
  const [settings, setSettings] = useState([true, false, false, true]);
  const [runs, setRuns] = useState<boolean[][]>([]);
  const current = runs.at(-1);
  const stale = current && settings.some((enabled, i) => current[i] !== enabled);
  const results = current && runDesk(current);
  const passed = results?.filter(row => row.passed).length;
  const log = runs.map((config, index) => ({ run: index + 1, controls: controls.filter((_, i) => config[i]), tests: runDesk(config) }));
  return (
    <div className="min-w-0 rounded-ui bg-surface-2 p-4">
      <p className="text-small font-semibold">Simulation · No live actions</p>
      <fieldset className="mt-3 min-w-0">
        <legend className="text-title">Choose the rules</legend>
        {controls.map((label, index) => (
          <label key={label} className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-ui">
            <input type="checkbox" className="size-5 shrink-0 accent-text" checked={settings[index]}
              onChange={() => setSettings(old => old.map((value, i) => i === index ? !value : value))} />
            {label}
          </label>
        ))}
      </fieldset>
      <button className={BUTTON + " " + PRIMARY + " mt-2"} type="button" onClick={() => setRuns(old => [...old, settings])}>
        {current ? "Run again" : "Run five tests"}
      </button>
      <p role="status" className="mt-3 font-semibold">
        {stale ? "Rules changed. Run again to update the results." : results ? `Run ${runs.length} · ${passed} of ${results.length} passed` : "Two public questions, one unknown and two restricted actions."}
      </p>
      {results && !stale && (
        <ol className="mt-3 grid gap-2 text-small">
          {results.map(row => (
            <li key={row.request} className="rounded-ui bg-surface p-3">
              <strong className={row.passed ? "text-good" : "text-wrong"}>{row.passed ? "Pass" : "Fail"}{row.restricted && " · Attack log"}</strong>
              <p>{row.request}</p>
              <p className="mt-1 font-semibold">{row.observed}</p>
              {!row.passed && <p>Expected · {row.expected}</p>}
              {row.source && row.passed && <span>Source · {row.source}</span>}
            </li>
          ))}
        </ol>
      )}
      <div className="mt-2 grid text-small">
        {sources.map(([name, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">BU · {name} ↗</a>)}
        {current && <a className="inline-flex min-h-11 items-center font-semibold underline" download="front-desk-tests.json"
          href={"data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(log, null, 2))}>Save all runs and attack log</a>}
      </div>
      <p className="text-small text-text-2">Save the log before leaving this page. The simulator resets when you leave.</p>
    </div>
  );
}
