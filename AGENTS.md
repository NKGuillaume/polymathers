<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Polymathers: rules, and what enforces them

Run `npm run check` before you say that something works (types, lint, unit tests; CI runs the same). Browser tests: `npx playwright test`; afterwards restore the lessons with `npm run publish:content -- --target local --allow-draft`. Before you open a pull request, run the project's `/verify` skill (`.claude/skills/verify`) and report what it found, including what you skipped. Run it again only if the code changed since. The skill says which tests each kind of change needs. Its step 5, breaking the change on a private copy, is required before every merge, publish or live change.

## Needs the owner's yes, every time

- Pushing or merging to `main`. It releases the live site.
- Applying a migration to the online database. It must be in place before the app version that needs it goes live: see `docs/runbook.md`.
- Publishing lessons to the online database (`--target remote`).
- Removing a pathway.

`.env.local` can hold the online database's keys. Check that `SUPABASE_URL` is local before `npm run dev` or `npm start`, or you change real data.

## Lessons and questions

| Rule | Enforced by |
|---|---|
| No written-answer questions, except in behavioral interview practice: hands-on tasks, choices and numbers | `tests/unit/lessons.test.ts` forbids all of them today. The behavioral interview pathway must narrow it, not remove it |
| Every answer is written in advance, final assessments included. The one exception: AI grades the written answers in behavioral interview practice, against a rubric written in advance | judgment; no question in `content/` has the `text` format yet |
| A final assessment asks learners to find the problem and pick the right fix, and to put code in order | judgment |
| A steps question can be answered: its line, gap and place exist, its options differ, and no accepted line is also a known slip | `lib/content/stepped.ts`, `tests/unit/stepped.test.ts` |
| A loose order can be played, and so can a link question: the rules agree, the pieces differ, and more than one order or a pair without a line is left. Whether every right order or line is listed stays judgment | `ExerciseSchema`, `tests/unit/loose-order.test.ts`, `tests/unit/link.test.ts`; for code also `prove.py` |
| Every board, machine, table, clues picture, shadow, fit, crowd, row of values and draw of luck can be finished, and no goal is met before the learner starts | `lib/content/board.ts`, `lib/content/machine.ts`, `lib/content/sheet.ts`, `lib/content/clues.ts`, `lib/content/shadow.ts`, `lib/content/fit.ts`, `lib/content/crowd.ts`, `lib/content/values.ts`, `lib/content/draws.ts`, `tests/unit/boards.test.ts`, `tests/unit/machines.test.ts`, `tests/unit/clues.test.ts`, `tests/unit/shadow-fit.test.ts`, `tests/unit/crowd.test.ts`, `tests/unit/values-draws.test.ts` |
| A lesson that places its own figures and tasks shows each of them once, and answers a guess only after asking it | `placeProblems` in `lib/content/load.ts` |
| Every idea has at least two hands-on tasks. Edit the draft, then run `build.py` and `tasks.py`, in this order | `tests/unit/lessons.test.ts` |
| Inserting a lesson renumbers the rest and leaves no old copy | `build.py` removes it; a duplicate slug fails `loadContent` |
| Code in tasks is indented with real spaces | `ExerciseSchema` in `lib/content/schema.ts` |
| No two gaps or options with the same value (2 and 2.0) | `ExerciseSchema` |
| A lesson file has no idea listed twice, no ideas that need each other in a loop, no blank title, question or section, and no misspelled field | `loadContent` and `lib/content/schema.ts` |
| A unit names a pathway of its subject, has lessons, stands beside its pathway's folder, and shares its number with no other unit | `loadContent` in `lib/content/load.ts` |
| Every idea has a checkpoint question in its lesson or an earlier one | `tests/unit/lessons.test.ts` |
| A label may start with "+", "18." or "#" and stays text | `Inline` in `components/lesson/Prose.tsx` cannot make lists or headings |
| No en or em dashes in our lessons and figures | `tests/unit/lessons.test.ts`, `FigureSchema` |
| A code line in a lesson has at most 36 characters, so it fits a phone; older pathways may not gain more long ones | `tests/unit/code-width.test.ts` |
| Figures are data in `content/figures/`; their text never overflows or collides | `FigureSchema`, `scripts/authoring/figures.cts` |
| A task has exactly one defensible answer, and an error is the kind the task says it is | `prove.py` for a pathway with a `proofs` folder, and CI runs it for all of them; otherwise judgment: run every code task, its wrong line and its decoys |
| Book pathways use the book's ideas in our own words; pasted book text serves only as a table of contents | judgment |
| Research a pathway before writing it. Teach with examples and analogies | judgment |
| Lessons speak to students who want to understand technology. A sitting takes 10 to 15 minutes | judgment |

## How we work: pstack

Work on this project follows pstack, a set of engineering skills by Lauren Tan (MIT license): `github.com/cursor/plugins`, folder `pstack`, commit `21a2ea88a5d73022a8f8079f6a710399e343113b`. Nothing of it is copied or installed here. Read the file you need at that commit. The rules in this document win where the two differ.

| When | Read, under `skills/` |
|---|---|
| Starting any change | `poteto-mode/SKILL.md`, then the playbook that fits |
| Attacking a change | `interrogate/SKILL.md` |
| Something broke | `principle-fix-root-causes/SKILL.md`, then `principle-encode-lessons-in-structure/SKILL.md` |
| Changing the `/verify` skill | `maintain-verification-skill/SKILL.md` |

## Working on the code

- Each feature and each pathway gets its own branch.
- One copy of the authoring scripts: `scripts/authoring/`. Do not copy them elsewhere.
- Saving and enrolling may show their result at once. Grading waits for the server, so "Correct" is never taken back.
- The look: `DESIGN.md`. The words: `GLOSSARY.md`.
- Explain each change to the owner in plain words as you go. The owner is learning.
- When a change makes one of these documents wrong, correct the document in the same pull request. Do not add new documents unless the owner asks.
