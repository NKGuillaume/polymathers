"use client";

import { useId, useState } from "react";
import type { Level } from "@/lib/content/schema";

const NAMES: Record<Level, string> = { beginner: "Simple", intermediate: "Standard", advanced: "In depth" };

/** Three written versions of one idea. The learner's record picks the first one shown; they can change it. */
export function LevelSwitch({ start, title, versions }: { start: Level; title: string; versions: Record<Level, React.ReactNode> }) {
  const [level, setLevel] = useState(start);
  const id = useId();
  return (
    <>
      <fieldset className="mb-6 flex w-fit overflow-hidden rounded-ui border-[1.5px] border-field">
        <legend className="sr-only">Explanation level for {title}</legend>
        {(Object.keys(NAMES) as Level[]).map((l) => (
          <label
            key={l}
            className="flex min-h-11 cursor-pointer items-center px-4 text-small font-semibold has-checked:bg-text has-checked:text-ground has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-focus"
          >
            <input type="radio" name={id} checked={level === l} onChange={() => setLevel(l)} className="sr-only" />
            {NAMES[l]}
          </label>
        ))}
      </fieldset>
      {versions[level]}
    </>
  );
}
