"use client";

import { useState } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { SubjectBadge } from "@/components/SubjectArt";
import { Plate } from "@/components/Plate";
import { RowLink } from "@/components/ui/Pending";
import { INPUT } from "@/components/ui/styles";
import { find, type PathwayRow } from "@/lib/find-pathway";
import { pathwayCount } from "@/lib/lesson-count";

type Row = PathwayRow & { subjectSlug?: string };

const anchor = (subject: string) => subject.toLowerCase().replaceAll(" ", "-");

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
          <input id="find" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Try DSA, system design or recursion" autoComplete="off" enterKeyHint="search" maxLength={100} className={`${INPUT} pl-11`} />
        </div>
        <p role="status" className="mt-2 text-small text-text-2 empty:hidden">
          {found && (found.length ? `${found.length} ${found.length === 1 ? "pathway" : "pathways"}` : "Nothing matches. Try one word, or look through the subjects.")}
        </p>
        {found?.length === 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {["DSA", "System design", "AI", "Maths"].filter((term) => find(rows, term)?.length).map((term) => (
              <button type="button" key={term} onClick={() => setText(term)} className="min-h-11 rounded-full border border-field bg-surface px-4 text-small font-semibold hover:bg-surface-2">{term}</button>
            ))}
          </div>
        )}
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
          <nav aria-label="Subjects" className="-mx-4 mt-12 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
            {subjects.map(([subject, list]) => (
              <a key={subject} href={`#${anchor(subject)}`} className="flex min-h-11 max-w-[calc(100vw-2rem)] shrink-0 items-center gap-2 rounded-full border-[1.5px] border-field px-4 text-small font-semibold hover:bg-surface-2">
                <SubjectBadge subject={list[0]?.subjectSlug} />
                {subject}
                <span className="font-normal text-text-2 tabular-nums">{list.length}</span>
              </a>
            ))}
          </nav>
          {subjects.map(([subject, list]) => (
            <section key={subject} id={anchor(subject)} aria-labelledby={`h-${anchor(subject)}`} className="mt-10 scroll-mt-6 border-t-2 border-text pt-4">
              <h2 id={`h-${anchor(subject)}`} className="text-heading">
                {subject}
              </h2>
              <ul className="-mx-2 mt-3 grid gap-1 sm:grid-cols-2 sm:gap-x-4">
                {list.map((p) => (
                  <Item key={p.slug} p={p} note={p.enrolled ? `${p.done} of ${pathwayCount(p.lessons.length, p.slug)}` : pathwayCount(p.lessons.length, p.slug)} />
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </>
  );
}
