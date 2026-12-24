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

Run `npm run check` before you say that something works (types, lint, unit tests; CI runs the same). Browser tests: `npx playwright test`; afterwards restore the lessons with `npm run publish:content -- --target local --allow-draft`.

| Rule | Enforced by |
|---|---|
| No essay questions: hands-on tasks, choices and numbers | `tests/unit/lessons.test.ts` |
| Every idea has at least two hands-on tasks. Edit the draft, then run `build.py` and `tasks.py`, in this order | `tests/unit/lessons.test.ts` |
| Inserting a lesson renumbers the rest and leaves no old copy | `build.py` removes it; a duplicate slug fails `loadContent` |
| Code in tasks is indented with real spaces | `ExerciseSchema` in `lib/content/schema.ts` |
| No two gaps or options with the same value (2 and 2.0) | `ExerciseSchema` |
| A label may start with "+", "18." or "#" and stays text | `Inline` in `components/lesson/Reading.tsx` cannot make lists or headings |
| No en or em dashes in our lessons and figures | `tests/unit/lessons.test.ts`, `FigureSchema` |
| Figures are data in `content/figures/`; their text never overflows or collides | `FigureSchema`, `scripts/authoring/figures.cts` |
| `docs/curriculum.md` names every pathway with its number of lessons | `tests/unit/lessons.test.ts` |
| One copy of the authoring scripts: `scripts/authoring/` | nothing; do not copy them elsewhere |
| A task has exactly one defensible answer, and an error is the kind the task says it is | judgment: run every code task, its wrong line and its decoys |
| Book pathways use the book's ideas in our own words; pasted book text serves only as a table of contents | judgment |
| Lessons speak to college students and people learning to code; one calm next step on each screen | judgment, `DESIGN.md` |
| Nothing goes live (push to `main`, remote migration, remote publish) and no pathway is removed without the owner's yes | judgment |
