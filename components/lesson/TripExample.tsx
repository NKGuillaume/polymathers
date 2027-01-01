"use client";

import { useState } from "react";

const ORDERS = 5;
const INITIAL_CAPACITY = 2;

export function TripExample() {
  const [capacity, setCapacity] = useState(INITIAL_CAPACITY);
  const trips = Math.ceil(ORDERS / capacity);
  return (
    <div className="rounded-ui bg-surface-2 p-3 sm:p-5">
      <h3 className="text-title">Five orders, one driver</h3>
      <p className="mt-1 text-small">Change the carrying limit. How many trips can you save?</p>
      <fieldset className="mt-4">
        <legend className="text-small font-semibold">Orders per trip</legend>
        <div className="mt-2 grid grid-cols-5 gap-1">
          {Array.from({ length: ORDERS }, (_, i) => (
            <button type="button" key={i} aria-pressed={capacity === i + 1} onClick={() => setCapacity(i + 1)} className="min-h-11 min-w-0 rounded-ui border border-field bg-surface font-bold aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-ground">{i + 1}</button>
          ))}
        </div>
      </fieldset>
      <div aria-hidden="true" className="my-4 flex flex-wrap gap-2">
        {Array.from({ length: trips }, (_, trip) => (
          <div key={trip} className="flex gap-1 rounded-ui border border-field bg-surface p-2">
            {Array.from({ length: capacity }, (_, slot) => {
              const order = trip * capacity + slot + 1;
              return <span key={slot} className={`grid size-7 place-items-center rounded-[6px] text-small font-bold ${order <= ORDERS ? "bg-rail text-(--on-rail)" : "border border-dashed border-field"}`}>{order <= ORDERS ? order : ""}</span>;
            })}
          </div>
        ))}
      </div>
      <p role="status" className="font-semibold">{trips} {trips === 1 ? "trip" : "trips"} · {ORDERS % capacity ? `The final trip carries ${ORDERS % capacity} ${ORDERS % capacity === 1 ? "order" : "orders"}.` : "Every trip is full."}</p>
    </div>
  );
}
