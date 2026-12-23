"use client";

import { useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { RowLink } from "@/components/ui/Pending";
import { INPUT } from "@/components/ui/styles";
import { find, type PathwayRow } from "@/lib/find-pathway";

const Row = ({ p, note }: { p: PathwayRow; note: string }) => (
  <li className="border-b border-line">
    <RowLink href={`/pathways/${p.slug}`} className="grid min-h-11 gap-1 py-3">
      <span className="font-semibold">{p.title}</span>
      <span className="text-small text-text-2">{note}</span>
    </RowLink>
  </li>
);

/** Search first, then `children` (where to go on or start), then every pathway behind its subject. Results take the place of both. */
export function PathwayList({ rows, children }: { rows: PathwayRow[]; children: React.ReactNode }) {
  const [text, setText] = useState("");
  const found = find(rows, text);
  const subjects = [...new Set(rows.map((p) => p.subject))].sort().map((s) => [s, rows.filter((p) => p.subject === s)] as const);
  return (
    <>
      <search className="mt-6 block">
        <label htmlFor="find" className="text-small font-bold">
          Find a topic
        </label>
        <input id="find" type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" enterKeyHint="search" maxLength={100} className={`${INPUT} mt-2`} />
        <p role="status" className="mt-2 text-small text-text-2">
          {found && (found.length ? `${found.length} ${found.length === 1 ? "pathway" : "pathways"}` : "Nothing matches. Try one word, or look through the subjects.")}
        </p>
      </search>
      {found?.length ? (
        <ul className="mt-2 border-t border-line">
          {found.map(({ row, lesson }) => (
            <Row key={row.slug} p={row} note={lesson ? `${row.subject} · Lesson: ${lesson}` : row.subject} />
          ))}
        </ul>
      ) : (
        <>
          {!found && children}
          <section aria-labelledby="all" className="mt-8">
            <h2 id="all" className="text-heading">
              By subject
            </h2>
            <div className="mt-3 border-t border-line">
              {subjects.map(([subject, list]) => (
                <details key={subject} open={subjects.length === 1} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 rounded-ui px-2 py-3 select-none hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      <span className="font-bold">{subject}</span>
                      {/* the names give the scent; once open, the rows below say them */}
                      <span aria-hidden="true" className="block truncate text-small text-text-2 group-open:hidden">
                        {list.map((p) => p.title).join(", ")}
                      </span>
                    </span>
                    <span className="text-small text-text-2 tabular-nums">
                      {list.length}
                      <span className="sr-only"> {list.length === 1 ? "pathway" : "pathways"}</span>
                    </span>
                    <CaretDownIcon size={20} aria-hidden="true" className="shrink-0 transition-transform duration-(--duration) ease-out group-open:rotate-180" />
                  </summary>
                  <ul className="mb-4 ml-2 border-t border-line pl-2 md:ml-4">
                    {list.map((p) => (
                      <Row key={p.slug} p={p} note={p.enrolled ? `${p.done} of ${p.lessons.length} lessons` : `${p.lessons.length} lessons`} />
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
