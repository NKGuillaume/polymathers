---
name: Polymathers
description: Evening study of open textbooks, set like a type specimen on a construction grid.
colors:
  ground-dark: "#1B1D20"
  ground-light: "#EBECE9"
  surface-dark: "#222528"
  surface-light: "#F7F7F5"
  surface-2-dark: "#2B2E32"
  surface-2-light: "#E0E1DD"
  text-dark: "#ECEDEE"
  text-light: "#1A1B1E"
  text-2-dark: "#A3A7AD"
  text-2-light: "#51555B"
  field-dark: "#73787F"
  field-light: "#7A7E85"
  line-dark: "#34383D"
  line-light: "#D3D5D1"
  grid-dark: "rgba(236, 237, 238, 0.05)"
  grid-light: "rgba(26, 27, 30, 0.06)"
  grid-major-dark: "rgba(236, 237, 238, 0.09)"
  grid-major-light: "rgba(26, 27, 30, 0.11)"
  specimen-yellow: "#FFD21F"
  on-accent-dark: "#1B1D20"
  on-accent-light: "#1A1B1E"
  accent-edge-dark: "#FFD21F"
  accent-edge-light: "#1A1B1E"
  focus-dark: "#FFD21F"
  focus-light: "#1A1B1E"
  selection-dark: "rgba(255, 210, 31, 0.3)"
  selection-light: "rgba(255, 210, 31, 0.5)"
  subject-mathematics-dark: "#7F9CFF"
  subject-mathematics-light: "#2347C7"
  subject-physics-dark: "#46C79B"
  subject-physics-light: "#0A7458"
  subject-philosophy-dark: "#C08CF0"
  subject-philosophy-light: "#772EAD"
  subject-psychology-dark: "#FF7AA8"
  subject-psychology-light: "#BF1859"
  subject-software-engineering-dark: "#B6C46B"
  subject-software-engineering-light: "#5A6618"
  subject-business-dark: "#F0A24A"
  subject-business-light: "#9A5800"
  subject-computer-science-dark: "#4FC3E6"
  subject-computer-science-light: "#006A8A"
  subject-artificial-intelligence-dark: "#FF8270"
  subject-artificial-intelligence-light: "#C02C1E"
typography:
  poster:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  say:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.8125rem"
    fontWeight: 400
    lineHeight: 1.42
    letterSpacing: "-0.01em"
  say-sm:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 400
    lineHeight: 1.45
  display:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  display-sm:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  lesson-title:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lesson-title-sm:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 800
    lineHeight: 1.3
  read:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  data:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  ui: "8px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
components:
  plane:
    backgroundColor: "{colors.specimen-yellow}"
    textColor: "{colors.on-accent-dark}"
    typography: "{typography.display-sm}"
    rounded: "{rounded.ui}"
    padding: "16px 24px"
    height: "120px"
  button-primary:
    backgroundColor: "{colors.specimen-yellow}"
    textColor: "{colors.on-accent-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 16px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.ground-dark}"
    textColor: "{colors.text-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 16px"
    height: "44px"
  ask-button:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-2-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 12px"
    height: "36px"
  input:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.ui}"
    padding: "12px"
  citation-chip:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 12px"
    height: "32px"
  cell-done:
    backgroundColor: "{colors.text-dark}"
    textColor: "{colors.ground-dark}"
    size: "28px"
  cell-here:
    backgroundColor: "{colors.specimen-yellow}"
    textColor: "{colors.on-accent-dark}"
    size: "28px"
  cell-to-come:
    backgroundColor: "{colors.ground-dark}"
    textColor: "{colors.text-2-dark}"
    size: "28px"
  nav-item-current:
    backgroundColor: "{colors.text-dark}"
    textColor: "{colors.ground-dark}"
    typography: "{typography.ui}"
    rounded: "{rounded.ui}"
    height: "44px"
  definition:
    backgroundColor: "{colors.surface-2-dark}"
    textColor: "{colors.text-dark}"
    typography: "{typography.read}"
    rounded: "{rounded.ui}"
    padding: "16px 24px"
---

# Design System: Polymathers

Direction C, "Specimen", chosen by the owner at gate G2 (2026-12-18). Reference mockup: `~/.gstack/projects/polymathers/designs/g2-directions-20261218/direction-c.html`. The tokens live in `app/globals.css`; this file and that file change together.

Components in the front matter reference the `-dark` tokens, because dark leads. In light mode each `-dark` token swaps for its `-light` twin. `specimen-yellow` is the same in both themes.

## Overview

**Creative North Star: "The Specimen Sheet"**

Polymathers is set like a type specimen drawn on a construction grid. One grotesk family does every job, from 44px greetings to 14px labels. A faint 8px grid with a 40px major line shows only where the frame is being built: the lesson header and the top of Today. Reading happens on a plain surface with no grid, no texture and no ornament, because the learner is there to read mathematics at night.

The system has one loud object per screen: the yellow plane, which holds the single primary action ("Review 5 (~8 min)" on Today). Beside it stands one picture: the pathway's plate, a drawing of the idea the pathway is about, in the colour of its subject. The plate fills with solid colour as lessons are finished, so colour is earned and progress can be seen without reading a number. Everything else is ink, grey and rule. State is drawn as a mark, never as a hue alone: ink for done, yellow for here, an outline for still to come. That rule drives section progress, the pathway's lesson cells and the study week. Lesson numbers such as 1.1 and 1.4 are built from 5 by 7 cells, the way a grid alphabet is drawn. They are wayfinding, not decoration, and they assemble once when the surface opens.

Dark is the leading theme, because the main use is evening and late-night study on a laptop or phone. Light is a full peer with its own measured values, not an inversion. Density is moderate to high: Today is scanned quickly by a returning learner, while the reading column stays calm and generous.

**Key Characteristics:**
- One family (Schibsted Grotesk), weights 400 to 900, no serif and no monospace voice.
- One accent: specimen yellow, used for the primary action and the "here" mark only.
- Neutral graphite or chalk grounds that accept any of the 8 subject colours.
- A visible construction grid in frames and headers, never behind reading text.
- A plate per pathway: the drawing that carries subject, character and progress at once.
- Cell-built lesson numerals on the reading page.
- Flat tonal layers; the only shadow belongs to things that float over content.

## Colors

A neutral graphite (dark) or chalk-grey (light) palette with one saturated yellow, and 8 subject colours that belong to the plates.

### Primary
- **Specimen Yellow** (`specimen-yellow`): the one accent. It fills the yellow plane (Today's primary action), the primary button, the "here" cell in any progress row, the current section mark, and the Review count in navigation. Text on it is always `on-accent`. Outside Today's plane it covers well under 10% of a screen.

### Neutral
- **Graphite Ground / Chalk Ground** (`ground-dark` / `ground-light`): the page and frame colour, and the colour under the construction grid.
- **Reading Surface** (`surface-dark` / `surface-light`): the reading column, the next-lesson object, inputs and the tutor's empty fields. Reading text always sits on this.
- **Raised Surface** (`surface-2-dark` / `surface-2-light`): definitions, the learner's own messages in the tutor, hover fills. Tonal, never shadowed.
- **Ink** (`text-dark` / `text-light`): body text, headings, the done mark, the current nav item's fill, the 2px rule over each section heading and the 2px border of the check.
- **Secondary Ink** (`text-2-dark` / `text-2-light`): bylines, meta lines, captions, due dates, section numbers above headings.
- **Field** (`field-dark` / `field-light`): borders of inputs, buttons, outlined (to-come) cells and the next-lesson object. Passes 3:1 as a UI edge.
- **Line** (`line-dark` / `line-light`): dividers between rows and panels. Decorative, never the only signal of anything.
- **Grid / Grid Major** (`grid-*`, `grid-major-*`): the construction grid's 8px and 40px lines, and the outlines of unlit numeral cells.
- **Accent Edge** (`accent-edge-dark` / `accent-edge-light`): the border on every yellow mark. Ink in light mode, yellow in dark mode.
- **Focus** (`focus-dark` / `focus-light`): the focus ring. Yellow in dark mode, ink in light mode.
- **Selection** (`selection-dark` / `selection-light`): translucent yellow for `::selection`.

### Subject colours (8)
Mathematics, Physics, Philosophy, Psychology, Software engineering, Computer science, Artificial intelligence, and Business (no pathway yet), each with a `-dark` and `-light` value in the front matter. They colour the plates (`--subject-<slug>`); a subject without a colour is drawn in ink. Every one is at least 3:1 against ground, surface and surface-2 in both themes (lowest: Business light on surface-2, 4.24:1).

### Themes
`app/globals.css` writes every colour once as `light-dark(light, dark)` on `:root` with `color-scheme: light dark`, so the OS setting picks the theme by default. `<html data-theme="light">` or `data-theme="dark"` overrides it (the Settings choice System / Light / Dark). Tailwind's Lightning CSS lowers `light-dark()` into a variable fallback for browsers without it; the compiled CSS was checked for this.

### Measured contrast (WCAG 2)

| Pair | Needs | Dark | Light |
|---|---|---|---|
| Body text on ground | 4.5 | 14.41 | 14.52 |
| Body text on reading surface | 4.5 | 13.14 | 16.05 |
| Body text on surface-2 | 4.5 | 11.64 | 13.11 |
| Secondary text on ground | 4.5 | 6.99 | 6.32 |
| Secondary text on surface | 4.5 | 6.37 | 6.99 |
| Secondary text on surface-2 | 4.5 | 5.64 | 5.71 |
| Label on yellow plane | 4.5 | 11.66 | 11.88 |
| Label on a done cell (ground on ink) | 4.5 | 14.41 | 14.52 |
| Yellow mark edge vs ground | 3 | 11.66 | 14.52 |
| Focus ring vs ground | 3 | 11.66 | 14.52 |
| Focus ring vs surface | 3 | 10.63 | 16.05 |
| Field border vs ground | 3 | 3.80 | 3.44 |
| Field border vs surface | 3 | 3.46 | 3.80 |
| Lowest subject colour vs ground, surface or surface-2 | 3 | 5.26 | 4.24 |
| Yellow alone vs ground (why the edge exists) | 3 | 11.66 | 1.22 |

37 pairs per theme measured (74 in all, including every subject colour against ground, surface and surface-2), 0 failures. Yellow alone on the light ground is 1.22:1, which is why every yellow mark carries `accent-edge`.

### Named Rules
**The One Plane Rule.** A screen has at most one yellow plane or primary button. Yellow means "do this next" or "you are here", nothing else.

**The State Is a Mark Rule.** Done is an ink fill, here is a yellow fill with its edge, to come is a field outline. Never show state by hue alone, and never use a subject colour for state. The one exception is a plate, whose fill always stands beside the count in words ("4 of 6 lessons").

**The Ink Edge Rule.** In light mode every yellow fill carries a 1.5px `accent-edge-light` border. Without it the mark disappears.

**The Name Beside the Colour Rule.** A subject colour never appears without the subject's name next to it, or the pathway's, as text. The front page and the sign-in pages show plates as decoration beside a sentence that names the subjects.

## Typography

**Display Font:** Schibsted Grotesk (with Arial, sans-serif)
**Body Font:** Schibsted Grotesk (with Arial, sans-serif)
**Maths:** KaTeX's own fonts (KaTeX_Main, KaTeX_Math)

**Character:** a newspaper grotesk with sturdy, slightly condensed bold weights. At 900 it is a poster; at 400 and 18px it reads calmly for long stretches. One family keeps every screen on one voice.

### Loading plan
`app/layout.tsx` loads Schibsted Grotesk through `next/font/google` (variable weight 400 to 900, normal and italic, subsets latin and latin-ext, `display: "swap"`). Next self-hosts the files at build time, so no request goes to Google at runtime. The font is exposed as `--font-schibsted` on `<html>` and mapped to Tailwind's `--font-sans`. Next's size-adjusted fallback keeps layout shift low while the font loads. Never fall back to `system-ui`: the fallback is Arial.

### Hierarchy
All sizes are rem, so the 4 text-size steps (100, 115, 130, 150%, set on `<html>`) scale everything, maths included.

- **Poster** (900, 3.75rem / 60px, 0.95, -0.035em): the front page headline and the result of a lesson, at 768px and wider.
- **Display** (900, 2.75rem / 44px, line height 1, -0.03em): page titles, the plane label and the title that opens an idea, at 768px and wider.
- **Display small** (900, 2.125rem / 34px, 1, -0.03em): the same on phones.
- **Lesson title** (800, 1.875rem / 30px, 1.1, -0.02em): the lesson's h1 in the lesson header; the plane label on phones.
- **Heading** (800, 1.5rem / 24px, 1.2, -0.015em): section headings in the reading column (1.1.2 Position and average velocity).
- **Lesson title small** (800, 1.375rem / 22px, 1.15, -0.02em): the lesson's h1 below 768px.
- **Title** (800, 1.1875rem / 19px, 1.3): the check, examples, tutor heading, Today block headings.
- **Say** (400, 1.8125rem / 29px, 1.42; 1.4375rem / 23px on phones): one short thought that has a whole lesson screen. `isShortPlainText` in `lib/content/steps.ts` decides: at most 55 words (34 under an opening title) of plain sentences.
- **Read** (400, 1.125rem / 18px, line height 1.6): lesson body. Measure: 66ch (`--measure`), which measured 72 characters per line at 1280 wide and 44 on a 390 phone. Keep it between 65 and 75 characters on desktop.
- **Card** (400, 1.25rem / 20px, 1.6): the text of one lesson screen at 768px and wider, where little text has a whole screen. Phones use Read.
- **UI** (400, 1rem / 16px, 1.5): interface text, tutor messages, list rows.
- **Small** (400, 0.9375rem / 15px, 1.45): bylines, meta lines, button text (at 600).
- **Label** (600, 0.875rem / 14px, 1.4): field labels, captions under cells, section numbers. Never below 14px.

### Numerals
Counts, dates, times, levels and "3 of 8 lessons" use tabular figures (`tabular-nums`; `<time>` and `<data>` get them by default). Short section numbers such as 1.1.2 stay proportional, because tabular figures space them out.

### Maths
Production renders maths with KaTeX (0.19.1, per the spec) using `output: "htmlAndMathml"`, so screen readers get MathML. Load KaTeX's CSS and fonts from the `katex` package (self-hosted, not a CDN). KaTeX keeps its own serif maths fonts; that contrast with the grotesk is intended. Set `.katex` to 1.05em inline and display maths to about 1.15em. Display maths sits in a scrollable region (`tabindex="0"`, `role="region"`, an `aria-label` that reads the equation in words), scrolls sideways on phones, and shows a soft edge shadow when it continues. The G2 mockups used native MathML as a stand-in.

### Named Rules
**The One Family Rule.** Schibsted Grotesk sets every word and every figure. No serif, no monospace, not even for numbers or code-like labels. Tailwind's `font-serif` and `font-mono` are removed.

**The Calm Column Rule.** Inside the reading column, weight steps do the work: 800 headings, 400 body, nothing heavier than 800 and no all-caps.

## Layout

One spacing scale in 4px steps: 4, 8, 12, 16, 24, 32, 48, 64px (`--s1` to `--s8`). Tailwind's `--spacing` is 4px, so the allowed utility steps are 1, 2, 3, 4, 6, 8, 12 and 16. Nothing else. Touch targets are at least 44px.

**Front page:** a headline and one real task that can be answered without an account, side by side at 1024px and wider. Then twelve plates, then how a lesson goes in three steps. Signed-in visitors go to Today. No claims, numbers or quotes that are not true of the product.

**Sign in, sign up and welcome:** the form on the left, plates on the right (`AuthFrame`); on a phone one row of plates comes below the form. The sign-in page must fit a window 720px tall without scrolling.

**Pathways page:** search first, then three pathways in progress (or good places to start) with large plates, then one row per subject with small plates that opens in place.

**A pathway:** the plate beside the title and the one action, what you can do by the end (before starting), then the lessons as numbered marks joined by a line. The line is ink as far as the learner has come. Each lesson names its ideas.

**Results:** the plate on the left, on the right a poster title, one sentence, the ideas as marks and the next lesson as the only yellow button.

**Catalogue rule:** Never the whole catalogue at once: 24 equal rows are hard to choose from. Search reads pathway, subject and lesson names, and its results take the place of the lists.

**Reading page by width** (spec Issue 12):
- 1280px and wider: sections rail 240px, reading column (max 66ch, left aligned, 32px padding), tutor 380px (collapsible to a "Tutor" button).
- 1024 to 1279px: sections in a drawer behind a menu button, reading, tutor.
- 768 to 1023px: reading, with the tutor as a side sheet.
- Below 768px: a top bar with back and "Section 2 of 5" (opens the section list), then reading, then the tutor as a bottom sheet (peek, half, full). The sheet drops to peek while the answer box has focus and never covers it.

The lesson header (back, cell numeral, h1 with meta line, 5-cell section progress) sits on the construction grid. Below 768px the numeral sits beside the h1 at 3px cells and the progress cells hide, because the top bar already says "Section 2 of 5".

**Today:** sidebar 232px at 768px and wider, a bottom tab bar (Today, Pathways, Review, Map, You) below 768px, hidden inside a lesson and in endless practice. The top band (greeting, date and the plane with its plate) sits on the construction grid; everything below sits on plain ground: the other pathways with small plates, and a 304px side column with the week and "What you know" that moves below on phones. A review asks for at most one sitting, so the plane says "Review 10 ideas" even when more are waiting. A new learner sees the plane ("How Programs Work, Start lesson 1", which enrols and opens it), two other starting points and one link to the rest; the side column appears with the first pathway. Afterwards Today lists at most 4 pathways, the last studied first. Lists are rows separated by 1px lines, not card grids.

### Named Rules
**The Construction Grid Rule.** The grid (`construction-grid` utility) appears in frames and headers only: the lesson header and the top band of Today. Never behind reading text, the tutor, forms or lists. Text placed on it sits on a `ground` backing.

## Elevation & Depth

Flat by default. Depth comes from tonal layers: ground, then surface (reading), then surface-2 (definitions, raised fills). Borders separate panels (1px `line`). The only shadow belongs to elements that float over content: the phone tutor sheet and the phone section menu.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 -10px 24px -14px rgba(0,0,0,.5)` for the bottom sheet, `0 12px 28px -12px rgba(0,0,0,.5)` for the dropdown): only for overlays that cover the reading column.

### Named Rules
**The Flat-By-Default Rule.** Nothing in the page flow has a shadow. If it does not float over content, it gets a tone or a line instead.

## Shapes

One radius: 8px (`--corner`, Tailwind `rounded-ui`) on every control, container, input, chip, the yellow plane and the top corners of the phone sheet. It is the only radius in the system.

Marks smaller than 40px are square, with no radius at all (`rounded-none`): progress cells, pathway cells, week cells, section marks, the Review count and subject swatches. They match the square pixels of a cell numeral, so every mark in the system is built from the same square. An unrounded square has no radius, so it is not a second one.

Borders: 1.5px on controls and outlined cells, 1px on dividers, 2px for the rule over each section heading and for the check's frame. Phone frames in mockups are not product shapes.

## Components

### Yellow plane (signature)
The single primary action on Today, as one block: the plate on the left (on top on phones), yellow on the right with one line about where it leads, the label in display (900) and an ink button shape with the verb. `accent-edge` border, 8px radius. The whole block is one link or button. A review shows the memory drawing: a curve that falls more slowly after each review. Hover lifts it 2px; press returns it.

### Plates (signature)
`components/Plate.tsx`: one drawing per pathway, 160 by 120 units on the 8 unit grid, 3 unit lines and solid shapes, no text. Draw the idea, not an icon for the name: falling dominoes for proof, a sheared grid for linear algebra, two tables that share a key for databases. A new pathway needs a drawing; until then it gets rising bars.
- **To learn:** the subject's colour as line on a 15% tint. **Learned:** ground on the solid colour, filled from the left, one equal strip per finished lesson.
- **Sizes:** 96 to 112px wide in rows, half the column in a header. Always 8px radius, and `aria-hidden`, because the name and the count are beside it.
- **Growth:** right after a checkpoint, the new strip fills in over 700ms, once.

### Cell numerals (signature)
Lesson numbers drawn from 5 by 7 cells. Lit cells fill with `text`; unlit cells show only a 1px inset outline in `grid-major`, so the glyph sits on its own small grid. The element is `aria-hidden="true"`; the number also appears as text in the heading (visually hidden if needed).

- **Sizes:** cell 6px with a 2px gap in the desktop lesson header; 7px on Today's next-lesson object; 3px beside the h1 on phones. The gap between glyphs is 0.8 of a cell.
- **Use:** lesson numbers only (1.1, 1.4, 2.10). Never counts, scores, streaks or hero metrics.
- **Motion:** see Motion below.

Glyph set (1 = lit, 0 = unlit; 7 rows, top to bottom; digits are 5 cells wide, the point is 1 cell wide). The 1, 4 and point match the G2 mockup.

```text
0  01110 10001 10001 10001 10001 10001 01110
1  00100 01100 00100 00100 00100 00100 01110
2  01110 10001 00001 00010 00100 01000 11111
3  11111 00010 00100 00010 00001 10001 01110
4  00010 00110 01010 10010 11111 00010 00010
5  11111 10000 11110 00001 00001 10001 01110
6  00110 01000 10000 11110 10001 10001 01110
7  11111 00001 00010 00100 01000 01000 01000
8  01110 10001 10001 01110 10001 10001 01110
9  01110 10001 10001 01111 00001 00010 01100
.  0 0 0 0 0 0 1
```

```text
 0      1      2      3      4      5      6      7      8      9     .
.###.  ..#..  .###.  #####  ...#.  #####  ..##.  #####  .###.  .###.  .
#...#  .##..  #...#  ...#.  ..##.  #....  .#...  ....#  #...#  #...#  .
#...#  ..#..  ....#  ..#..  .#.#.  ####.  #....  ...#.  #...#  #...#  .
#...#  ..#..  ...#.  ...#.  #..#.  ....#  ####.  ..#..  .###.  .####  .
#...#  ..#..  ..#..  ....#  #####  ....#  #...#  .#...  #...#  ....#  .
#...#  ..#..  .#...  #...#  ...#.  #...#  #...#  .#...  #...#  ...#.  .
.###.  .###.  #####  .###.  ...#.  .###.  .###.  .#...  .###.  .##..  #
```

### Progress cells
One row of square marks with no radius: section progress (5 cells, 28px; 22px if ever shown on a phone), the pathway (one 36px cell with the lesson's number at the start of each lesson row, so the list is also the progress), the study week (7 cells, up to 40px, day names below, today with a 2px dashed ink border). Done = `text` fill with `ground` label; here = yellow fill with `accent-edge`; to come = 1.5px `field` outline with `text-2` label. Each row has a text equivalent: "Section 2 of 5", "3 of 8 lessons", "5 of 7 days this week", and a `role="img"` label.

### Buttons
- **Shape:** 8px radius, 44px tall, 1.5px border, label in small at 600.
- **Primary:** yellow fill, `accent-edge` border, `on-accent` text. At most one per screen (the plane counts as the primary on Today).
- **Ghost:** transparent with a 1.5px `field` border; hover fills `surface-2`; press moves 1px down.
- **Ask:** 36px tall with an invisible hit area to 44px, 1.5px `line` border, `text-2` label with a chat icon, on every section heading. "Ask about selection" appears as a floating bar while text in the reading column is selected.
- **Disabled:** 45% opacity, `not-allowed` cursor, and a visible reason in the helper text ("Write an answer to submit.").

### Inputs / Fields
- **Style:** `surface` fill, 1.5px `field` border, 8px radius, 12px padding, UI type. Label above in small at 700; helper text below in small `text-2`, linked with `aria-describedby`. No placeholder as a label.
- **Focus:** the global 2px focus ring with a 2px offset.
- **Error:** see States: error and success. A 2px `text` border, never red.
- **Disabled:** 45% opacity and a visible reason in the helper text.

### States: error and success
Errors and success keep the one accent: there is no red and no green in Polymathers. State is carried by ink, an icon and words.

- **Status messages:** ink text (`text`) plus a Phosphor icon, regular weight, 20px: `Warning` for an error, `Check` for success. The icon is `aria-hidden="true"`; the sentence carries the meaning.
- **Field errors:** the field gets a 2px border in `text` (`--field-error-border`, an alias of `--text`; Tailwind `border-field-error`) and `aria-invalid="true"`. The message sits directly below the field in small type with the `Warning` icon, and is linked to the field with `aria-describedby`. `app/globals.css` applies the 2px ink border to any `input`, `textarea` or `select` with `aria-invalid="true"`.
- **Submit and page errors:** a block with `role="alert"`: a plain sentence saying what happened, plus a recovery action as a button or link. Use the spec's copy: "Couldn't load" with a Retry button (Issue 4's "Couldn't load · Retry"). Never apologise, never blame the learner, never use an em dash.
- **Success:** the same pattern with the `Check` icon and a past-tense sentence ("Answer submitted."). It replaces the control's text in place; it is not a toast and it is not green.
- **Pending:** the spec's "Submitting…" in the button, with the button disabled while it waits. A link or plane that was pressed dims to 55% until the next page is there (`components/ui/Pending.tsx`).
- **Not found:** "Page not found", one sentence and "Go to Today", inside the navigation when signed in.
- **Never:** colour as the only signal, a red or green token, a coloured left border, or a yellow fill for an error (yellow means "do this next" or "you are here").

### Citation chip
Inline in tutor answers: a 32px link chip naming the source ("Active Calculus 1.1.2, units"), 1.5px `line` border, label at 600. Text the tutor adds beyond the sources is labelled "Tutor explanation (AI):" in bold `text-2`.

### Definitions, examples and the check
Quoted examples (markdown `>`) sit on `surface-2` with an 8px radius and no side border.
Definitions sit on `surface-2` with an 8px radius and a title in title weight; no side border. Examples are a title plus body, with no container. The check (an exercise with an answer box) has a 2px ink frame, 8px radius and 24px padding: it is an object you act on, so it is allowed to be a box.

### Lesson steps and tasks
A lesson runs one screen at a time. **Each idea opens with one of its tasks, before the explanation** ("Try it first. A guess is fine."), because a guess prepares the reading (`lib/lesson-flow.ts`):
- **Right:** the explanation is skipped, and "Read it anyway" stands beside "Continue".
- **Missed, or "I don't know yet":** nothing is saved, no answer is shown and nothing is called wrong. The explanation follows under one quiet line ("This is how it works. Then you try again."), then the same task.
- **Missed after the explanation:** it comes back at the end of the lesson, three turns at most.
- An idea with one task, or without reading, is read first. Back goes only to an explanation just read.

The sticky top bar has the title, "Idea 1 of 2", a close button and one bar per idea: ink for what is done, yellow while the learner is in it. The number of screens changes with the answers, so it is never shown, and a bar never shrinks (`lib/lesson-progress.ts`). The title of an idea is large once, when its explanation opens. Words that lead into a figure share its screen; a figure without words has its caption beside it.

One yellow button sits in a sticky bottom bar (`BAR` in `components/ui/styles.ts`), the same on every lesson, recall and practice screen: the way on never moves, fills the width on phones, and sits no lower than 820px on tall desktops. Enter or the right arrow goes on from a text screen, the left arrow goes back, and Enter goes on from a verdict. When a verdict arrives, at most the first 38% of the screen height of it is scrolled into view, so the marked answer stays in sight above it.

The recap says what happened in this visit and nothing else: "Today you learned", "You already knew" (right before the explanation, which was skipped) and "Needs more practice" (last answer missed). Then the checkpoint. The full text, in order, stays on the reading page.

Tasks use pieces and slots. A piece is a `field`-bordered button at least 44px tall. It can be dragged, or tapped and then placed, and works from the keyboard. After checking, pieces get an ink border and a check or a cross; never red or green. A piece that was elsewhere says where the learner had put it ("You: 4"). The verdict rises above the button with a square mark: ink with a check for right, half ink for partly there, an outline with a cross for not quite. "I don't know yet" shows the answer without marking anything as wrong.

### Endless practice
A vertical feed under a fixed bar (title, running count, close button). Each exercise fills the space below the bar and snaps into place; a taller one scrolls inside its own stop. It reuses the lesson's tasks and feedback. "Next" scrolls to the following exercise, at once under reduced motion. The count is plain text: no streak, points or goal.

### Navigation
- **Sidebar (768px and wider):** 232px, brand in 900, rows 44px with Phosphor icons; the current row fills with `text` and its label turns `ground`; the Review count is a square yellow 24px mark (no radius) with `on-accent` text.
- **Tab bar (below 768px):** 5 tabs, at least 52px tall; the current tab's icon sits on a square yellow mark.
- **Lesson section list:** rows with a square 14px mark, no radius (done, here, to come), section number in `text-2`, title; the current row has a `surface` fill and 600 weight.

### Tutor
A right panel (380px) with a heading, a Lesson / Socratic switch (the checked option fills with `text`), a context line, messages (the learner's on `surface-2`, 8px radius), three suggested questions when empty, and an ask box at the bottom. On phones it is the bottom sheet.

### Icons
Phosphor, regular weight, inline SVG, 20px (16px inside small buttons). Decorative icons next to text get `aria-hidden="true"`.

### Themed browser surfaces
Set globally in `app/globals.css`: `::selection` in translucent yellow; `caret-color` in `text`; a 2px `:focus-visible` outline in `focus` with a 2px offset; thin scrollbars in `field` on a transparent track; link underlines offset 0.22em at 1.5px; tabular figures on `<time>` and `<data>`; `accent-color` for native checkboxes and radios.

### Motion
- **Easing and timing:** ease-out only, `cubic-bezier(0.2, 0.9, 0.25, 1)` (`--ease`, Tailwind `ease-out`). State changes take 160ms (`--duration`). Animate transform and opacity only, and `clip-path` for a plate.
- **One authored moment per surface:** on the result page the plate gains its strip; on the reading page the cell numeral assembles once. Each lit cell scales from 0.3 and fades in over 280ms (`animate-cell`), column by column from left to right, 12ms apart (set `--k` per lit cell and `animation-delay: calc(var(--k) * 12ms)`). It does not replay on re-render, theme change or scroll.
- **Everything else is a response:** plane lift 2px on hover, buttons 1px on press, the phone sheet sliding between peek and half, the selection bar fading in. A lesson screen arrives over 180ms from 16px on the side the learner is heading to while the bars stay still; a verdict rises 8px over 200ms and its mark pops in; the bar of an idea grows over 300ms.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, `app/globals.css` sets `animation: none` and zero transition duration on everything. The cell numerals then render fully lit at once, with no delay, because the animation's start state lives only in the keyframes. Smooth scrolling is also turned off.

## Do's and Don'ts

### Do:
- **Do** lead with dark: evening study is the main use. Check both themes before shipping a screen.
- **Do** keep one yellow plane or primary button per screen (The One Plane Rule).
- **Do** draw state as a mark: ink done, yellow here, outline to come, with the words alongside ("3 of 8 lessons", "1 fading", "Learning").
- **Do** put the subject's name next to every subject colour.
- **Do** keep reading text at 18px and the reading column at 66ch, on the plain surface.
- **Do** use rows and 1px lines for lists. A box is allowed only when it is the object you act on: the next lesson, the check. Up to three large plates may stand side by side on Pathways.
- **Do** use the spec's copy word for word, including "5 of 7 days this week", "Tutor explanation (AI)" and "Couldn't load · Retry".
- **Do** give every target at least 44px and keep the focus ring visible.

### Don't:
- **Don't** show a streak number anywhere in Polymathers. The week shows "N of 7 days this week" and a 7-cell row.
- **Don't** use em dashes or en dashes in UI copy. Use a comma, a colon, "to" or a middle dot. The minus sign in maths is fine.
- **Don't** build card mosaics or card grids, including on Today.
- **Don't** use gradient heroes, gradient text or gradient washes.
- **Don't** use emoji or unicode symbols as icons; use Phosphor.
- **Don't** use coloured left-border callouts; definitions use a tone.
- **Don't** use glow, neon outlines or coloured shadows.
- **Don't** use `system-ui` as the voice, a second typeface, or a monospace for numbers.
- **Don't** put eyebrow or kicker labels above headings, or all-caps labels.
- **Don't** place the construction grid behind reading text, the tutor, forms or lists.
- **Don't** put a yellow fill on the light ground without its ink edge.
- **Don't** use yellow for anything except the primary action and the "here" mark.
- **Don't** use cell numerals for counts, scores or hero metrics; they mark lesson numbers.
- **Don't** use a subject colour outside a plate.
- **Don't** add a red or green for errors or success; use ink, the `Warning` or `Check` icon and a sentence.
- **Don't** round a mark under 40px; marks are square, and 8px is the only radius.
- **Don't** animate anything on load except the cell numeral and the new strip of a plate, and never on scroll.
