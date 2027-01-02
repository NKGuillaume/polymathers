"use client";

import { useState } from "react";
import { BUTTON, PRIMARY } from "@/components/ui/styles";

const evidence = [
  "A newsletter says most residents favor closing Elm Street to cars.",
  "The underlying survey reached 40 cycling club members. Thirty supported the closure.",
  "Two other newsletters cite the same poll. The town clerk confirms only the date of the vote.",
];

export function EditorialDesk() {
  const [ratings, setRatings] = useState<number[]>([]);
  const [rating, setRating] = useState<number | null>(null);
  const done = ratings.length === evidence.length;
  return (
    <div className="rounded-ui bg-surface-2 p-4">
      <p className="text-small font-semibold">Fictional newsroom · Confidence exercise</p>
      <p className="mt-3 text-title">Do most town residents support the closure?</p>
      <ol className="mt-4 grid gap-3" aria-live="polite">
        {evidence.slice(0, ratings.length + 1).map((item, i) => (
          <li key={item} className="rounded-ui bg-surface p-3">
            {item}
            {ratings[i] !== undefined && <p className="mt-1 font-semibold">Your confidence · {ratings[i]}%</p>}
          </li>
        ))}
      </ol>
      {done ? (
        <div role="status" className="mt-4">
          <p>{ratings[2] > ratings[1] ? "What new evidence about residents raised your estimate? Both newsletters reuse the same sample." : "The repeated reports add no independent information about residents."} The club result alone cannot establish townwide support. Your percentages are for reflection and reset when you leave.</p>
          <button type="button" className={BUTTON + " mt-3"} onClick={() => setRatings([])}>Start over</button>
        </div>
      ) : (
        <div className="mt-4">
          <label className="block font-semibold">
            Confidence · {rating === null ? "Choose 0 to 100%" : rating + "%"}
            <input type="range" min={0} max={100} value={rating ?? 50} className="block min-h-12 w-full accent-text"
              onChange={e => setRating(e.currentTarget.valueAsNumber)} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={BUTTON} onClick={() => setRating(ratings.at(-1) ?? 50)}>{ratings.length ? "Keep my estimate" : "Use 50%"}</button>
            <button type="button" className={BUTTON + " " + PRIMARY} disabled={rating === null}
              onClick={() => { if (rating !== null) setRatings([...ratings, rating]); setRating(null); }}>
              {ratings.length === evidence.length - 1 ? "Compare estimates" : "Reveal next source"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
