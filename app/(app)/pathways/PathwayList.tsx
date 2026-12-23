"use client";

import { useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { Plate } from "@/components/Plate";
import { RowLink } from "@/components/ui/Pending";
import { INPUT } from "@/components/ui/styles";
import { find, type PathwayRow } from "@/lib/find-pathway";

type Row = PathwayRow & { subjectSlug?: string };

const Item = ({ p, note }: { p: Row; note: string }) => (
  <li>
    <RowLink href={`/pathways/${p.slug}`} className="flex items-center gap-4 py-2">
      <Plate slug={p.slug} subject={p.subjectSlug} done={p.done} total={p.lessons.length} className="aspect-[4/3] w-24 shrink-0" />
      <span className="min-w-0">
        <span className="block text-title">{p.title}</span>
        <span className="mt-1 block text-small text-text-2">{note}</span>
      </span>
    </RowLink>
  </li>
);

/** Search first, then `children` (where to go on or start), then every pathway behind its subject. Results take the place of both. */
export function PathwayList({ rows, children }: { rows: Row[]; children: React.ReactNode }) {
  const [text, setText] = useState("");
  const found = find(rows, text) as { row: Row; lesson: string | null }[] | null;
  const subjects = [...new Set(rows.map((p) => p.subject))].sort().map((s) => [s, rows.filter((p) => p.subject === s)] as const);
  return (
    <>
      <search className="mt-6 block max-w-[560px]">
        <label htmlFor="find" className="text-small font-bold">
          Find a topic
        </label>
        <div className="relative mt-2">
          <MagnifyingGlassIcon size={20} aria-hidden="true" className="absolute top-1/2 left-3.5 -translate-y-1/2 text-text-2" />
          <input id="find" type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" enterKeyHint="search" maxLength={100} className={`${INPUT} pl-11`} />
        </div>
        <p role="status" className="mt-2 text-small text-text-2 empty:hidden">
          {found && (found.length ? `${found.length} ${found.length === 1 ? "pathway" : "pathways"}` : "Nothing matches. Try one word, or look through the subjects.")}
        </p>
      </search>
      {found?.length ? (
        <ul className="-mx-2 mt-2 grid gap-1 sm:grid-cols-2 sm:gap-x-4">
          {found.map(({ row, lesson }) => (
            <Item key={row.slug} p={row} note={lesson ? `${row.subject}. Lesson: ${lesson}` : row.subject} />
          ))}
        </ul>
      ) : (
        <>
          {!found && children}
          <section aria-labelledby="all" className="mt-12">
            <h2 id="all" className="text-heading">
              By subject
            </h2>
            <div className="mt-3 border-t border-line">
              {subjects.map(([subject, list]) => (
                <details key={subject} open={subjects.length === 1} className="group border-b border-line">
                  <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 rounded-ui px-2 py-3 select-none hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                      <span className="shrink-0">
                        <span className="block text-title">{subject}</span>
                        <span className="block text-small text-text-2 tabular-nums">
                          {list.length} {list.length === 1 ? "pathway" : "pathways"}
                        </span>
                      </span>
                      <span aria-hidden="true" className="flex h-9 flex-wrap gap-2 overflow-hidden group-open:hidden sm:h-12 sm:justify-end">
                        {list.map((p) => (
                          <Plate key={p.slug} slug={p.slug} subject={p.subjectSlug} done={p.done} total={p.lessons.length} className="aspect-[4/3] h-9 sm:h-12" />
                        ))}
                      </span>
                    </span>
                    <CaretDownIcon size={20} aria-hidden="true" className="shrink-0 transition-transform duration-(--duration) ease-out group-open:rotate-180" />
                  </summary>
                  <ul className="mb-4 grid gap-1 sm:grid-cols-2 sm:gap-x-4">
                    {list.map((p) => (
                      <Item key={p.slug} p={p} note={p.enrolled ? `${p.done} of ${p.lessons.length} lessons` : `${p.lessons.length} lessons`} />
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
