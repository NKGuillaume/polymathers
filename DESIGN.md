# Design

How Polymathers looks today. `app/globals.css` holds every value and is the source of truth; this page explains how to use them. It replaces the yellow "Specimen" design of 2026-12-18, which is in Git history.

## Character

Calm and green, with one pink accent. The learner is there to read and think, often in the evening, so a screen shows one clear next step and little else.

## Colour

- **Ground and surface:** pale green in light mode, deep green in dark mode. Reading text sits on `surface`.
- **Accent (`accent`, pink):** the primary button, the current place in the navigation, the focus ring in dark mode. Text on it is `on-accent`.
- **Rail (`rail`, dark green):** the sidebar, the phone tab bar and the main panel on Today, through the `shell` class.
- **Right and wrong:** `good` is green, `wrong` is amber. Each has a `-soft` tone for backgrounds. An icon or words always stand beside the colour.
- **Subjects:** each subject has its own colour, used on its plates and always near its name or its pathway's name.

Colours are written once as `light-dark(light, dark)`. The system setting picks the theme. Check both before shipping a screen.

## Type

Schibsted Grotesk sets everything except code in tasks, which uses a monospace font, and maths, which uses KaTeX's own. Sizes are the `--text-*` steps in `globals.css`. Lesson text is `read` (18px) and at most `--measure` (66 characters) wide. Nothing is smaller than `label` (14px).

## Space and shape

- Spacing follows `--s1` to `--s8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Controls and containers use `rounded-ui` (12px). Large panels use 20px. Round marks are full circles.
- Everything you can press is at least 44px tall.
- The page is flat. Only things that float over it, such as a menu or a term card, have a shadow.

## Parts

- **Buttons:** `PRIMARY` and `GHOST` in `components/ui/styles.ts`. At most one primary button on a screen.
- **Bottom bar:** `BAR` in the same file. It keeps the way on in one place through a lesson.
- **Plates:** `components/Plate.tsx`, one drawing for each pathway. Draw the idea, not an icon for the name. The plate fills as lessons are finished, and the count stands beside it in words.
- **Figures:** data in `content/figures/`, drawn by `components/lesson/Figure.tsx`. A picture a learner moves (`board`, `machine`, `sheet`, `clues`, `shadow`, `fit`, `crowd`, `values`, `draws`) works by dragging, tapping and the arrow keys, says in words what changed, and never blocks the way on. Pictures in questions show less help after a right answer and more after a miss (`lib/help.ts`).
- **Icons:** Phosphor. Beside text they are `aria-hidden`.

## Motion

Short and in response to the learner: `--duration` (160ms) with `--ease`. Under reduced motion nothing animates.

## Words

- No em or en dashes. Use a comma, a colon or "to".
- An error says what happened and what to do next. It never blames the learner.
- No streak counts. A missed day is never held against a learner in Polymathers.
