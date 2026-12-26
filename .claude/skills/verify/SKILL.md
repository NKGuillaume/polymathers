---
name: verify
description: Check a Polymathers change by running its tests and then using the real app on the local test database, at computer and phone size. Use in all Polymathers development, after any change to code, lessons, figures or the database and before calling it done or committing.
---

# Verify Polymathers

Prove the change works by using the app. Report only what you ran and saw.

## Safety

- Use only the local Supabase stack at 127.0.0.1. `.env.local` holds the online database's keys, so never run `npm run dev` or `npm start` directly. Run app commands through `local.mjs`, which stops if the database is not local.
- Never run `publish:content -- --target remote`, change the online database, push or release as part of verifying. Those need the owner's yes each time.
- Never stop the study-scheduler app on port 3000 or its containers.
- Write no code comments and no .md documents. Report in chat.

`local` below means `node .claude/skills/verify/local.mjs`, run from the project folder.

## 1. Say what should be true

Read `git status`, `git diff HEAD` and `git log --oneline @{u}..`. If the user named something, check that. Write one sentence: "When a learner does X, Y happens."

Then read every changed line of code for names and numbers:

- No magic numbers. Give a number that carries a meaning a named constant, such as `MASTERY_SCORE = 0.7`. Plain ones like 0, 1 or halving with 2 can stay.
- Every variable name says what the variable holds: `hiddenMatches`, not `hm` or `data`. A counter in a short loop can stay `i`.

Fix these in the lines you changed. Report older ones without changing them.

## 2. Run the checks

Pick by what changed:

| Change | Run |
|---|---|
| Lessons or figures only | step 1, and `npm run prove` if a lesson has code tasks. Play a changed lesson in the app only if it uses something no live lesson uses yet, such as a new question type or kind of figure |
| Code for one page or component | step 1 and only the browser test files for the pages it touches: `npm run e2e -- e2e/<name>.spec.ts --trace off --reporter=list`. Load the sample lessons first and put the real ones back after, as in steps 2 and 3 |
| The database, sign-in, saving progress, grading, publishing, or a component most pages share | everything below |
| Before a release that joins several features | everything below |

If you are not sure which row fits, run everything. Say what you skipped.

If the local stack is off, start it with `npx supabase start`.

1. At the same time: `npx tsc --noEmit --incremental false`, `npx eslint .`, `npx vitest run`.
2. Then in the background, one after another, because they share one database:
   - `npm run test:db`
   - `npm run publish:content -- --target local --content tests/fixtures/content --allow-draft`, which loads the sample lessons the next two need
   - `local "npm run test:int"`
   - `npm run e2e -- --trace off --reporter=list`
3. Always put the real lessons back afterwards: `npm run publish:content -- --target local --allow-draft`.

If a browser test runs out of time, run that file again on its own before calling it a bug.

If these fail with `orphan_slug`, a practice account has leftover progress in the local database. Find whose it is. Clear it only if it is an `@example.test` account that no running session is using.

## 3. Use the app

Run `local "npm run build"`, then `local "npx next start -p 3101"` in the background, and wait for "Ready".

Do this at 1280 by 900, then at 390 by 844, with a screenshot of each page:

1. Sign up with a new `verify-<random>@example.test` account.
2. Open Pathways, start a pathway and open its first lesson.
3. Answer a task wrong, then right, and finish the lesson and its checkpoint.
4. Open Today, Pathways, Review, Graph (`/concepts`), You and Practice.
5. Go to the pages and lessons the change touches.

On each page look for sideways scrolling, cut-off text, missing figures, buttons under 44 pixels tall and browser console errors.

## 4. Judge the UI

For a change to how the app looks, load the `design-taste-frontend` skill and use its checks that fit an app. Keep the look the app already has.

Saving and enrolling should respond at once and undo themselves with a message if the server refuses. Grading must wait for the server's answer, so a learner never sees "Correct" taken back.

## 5. Try to break it

Pick three that fit the change: refresh in the middle of a lesson, submit twice, submit empty, press Back, open a page signed out, use only the keyboard.

## 6. Clean up and report

Stop the server you started and delete the `verify-` account from the local database.

If asked only to check, report the problems and ask before fixing. When fixing, first write a test that fails because of the bug.

Run this skill before opening a pull request. Once it is open, run it again only if the code changed since the last run, a merge from `main` that touches the same files included. GitHub repeats the types, lint, unit tests and proofs by itself.

Report the verdict (works, broken or could not verify), what you ran and saw, what you tried to break, and what you did not check.
