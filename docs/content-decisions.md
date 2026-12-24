# Content decisions

## G1: first launch book (decided 2026-12-18)

- **Book:** Active Calculus, 2nd edition, by Matthew Boelkins. Single-volume online edition: https://activecalculus.org/single2e/
- **Lesson shape:** one book section per lesson.
- **Chosen by:** the owner, from the candidates below.

### License evidence (checked 2026-12-18)

- URL: https://activecalculus.org/single2e/frontmatter-3.html (colophon)
- Quote: "Permission is granted to copy and (re)distribute this material in any format and/or adapt it (even commercially) under the terms of the Creative Commons Attribution-ShareAlike 4.0 International License."
- Copyright line: "(c)2012-2025 Matthew Boelkins". The site home page also says each text carries a Creative Commons BY-SA license.
- AI/ML/text-mining: no clause on the colophon, the front matter or the home page. https://activecalculus.org/robots.txt is only `User-agent: *` / `Crawl-Delay: 20` (no AI-bot blocks). Honour the crawl delay if fetching from the site; the PreTeXt source repo (github.com/active-calculus/active-calculus-single-mbx) is the better import route.
- Format: PreTeXt-generated HTML, one page per section (e.g. `sec-1-1-vel.html`); math is LaTeX rendered by MathJax.

### Outline (48 sections)

1. Understanding the Derivative (8): 1.1 to 1.8
2. Computing Derivatives (7): 2.1 to 2.7
3. Using Derivatives (6): 3.1 to 3.6
4. The Definite Integral (4): 4.1 to 4.4
5. Evaluating Integrals (6): 5.1 to 5.6
6. Using Definite Integrals (5): 6.1 to 6.5
7. Differential Equations (6): 7.1 to 7.6
8. Taylor Polynomials and Taylor Series (6): 8.1 to 8.6

Appendices: A short table of integrals; answers to activities; answers to selected exercises.

### Attribution text shown on the site

> Active Calculus, 2nd edition, by Matthew Boelkins, (c) 2012-2025, is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Source: https://activecalculus.org/single2e/. Adapted by Polymathers: sections were split into lessons and reformatted; adapted text is also released under CC BY-SA 4.0.

### Share-alike obligation

Lesson text adapted from the book is released under CC BY-SA 4.0 too. Keep book-derived text separate from Polymathers code and original content, and keep the attribution on every adapted lesson. Check individual figure credits before reusing images.

### Other candidates (not chosen)

- **forall x: Calgary** (CC BY 4.0, philosophy/logic): chapter-level HTML pages, a GPTBot block in robots.txt, and symbol-heavy rather than a survey of philosophy. Fallback for a beginner topic.
- **Noba Project, Introduction to Psychology** (CC BY-NC-SA 4.0): non-commercial limit, Terms of Service ban "automated process" access, license revocable, and a loose module collection rather than one book.

## Original lessons for five subjects (2026-12-22)

On 2026-12-22 the owner asked for predefined lessons, difficulty levels and assessment questions for every discipline, using books and research to decide structure and order. For the subjects below this replaces the earlier rule that lessons use only a book's own text. Mathematics still uses Active Calculus.

| Subject | Pathway (slug) | Lessons | Ideas | Questions | Order informed by |
|---|---|---|---|---|---|
| Computer Science | `programming-foundations` | 6 | 12 | 66 | Think Python 3e, CS2023 |
| Physics | `motion-and-forces` | 6 | 12 | 66 | AP Physics 1, Force Concept Inventory |
| Psychology | `mind-and-behaviour` | 7 | 14 | 77 | APA introductory psychology pillars |
| Philosophy | `thinking-clearly` | 6 | 12 | 66 | Rebus *Logic*, Stanford Encyclopedia |
| Artificial Intelligence | `how-ai-works` | 7 | 14 | 77 | AI4K12, Dive into Deep Learning, CS2023 |

Rules every lesson follows:

- Two ideas per lesson. Each idea is written three times (Simple, Standard, In depth), never generated during a session. Lessons are pitched at college students and people learning to code (owner, 2026-12-22): everybody starts at Standard, and Simple is offered after repeated trouble with an idea.
- Per idea: two hands-on tasks inside the lesson (fill in the gaps, find and fix the mistake, put in order, sort), at least two recall and two apply questions. No essay boxes (owner, 2026-12-22); per lesson, at least one question that connects ideas.
- Each wrong option is a real misconception with its own explanation. The right option is not reliably the longest.
- Contested findings are reported as contested (for example the actor-observer asymmetry, the Stanford prison study, infant object permanence).
- No text is copied. Sources are linked under "Go deeper". The lessons are released under CC BY-SA 4.0, and the page says they were drafted with AI.

**These are drafts written by Claude and no subject expert has read them. They are not published to the remote project until the owner approves.** Numbers were checked by computation and links by request; the facts were checked against sources only in part.

The lessons from Active Calculus have no Simple or In depth versions yet.

## Book pathways (2026-12-22)

The owner asked for one pathway per book and per concept. The list, the status of each and the rules are in `curriculum.md`. Built first: `how-to-prove-it` (8 lessons, 16 ideas), `data-intensive-applications` (8, 16; now 12, 24, after a check against the table of contents) and `meditations` (5, 10). Then `pragmatic-programmer`, `philosophy-of-software-design` and `the-republic` (6 lessons and 12 ideas each). General pathways, 6 lessons and 12 ideas each: `data-structures-and-algorithms` (now 8, 15), `databases-and-sql`, `how-the-web-works`, `system-design`, `algebra` and `probability-and-statistics`. They follow the rules above. They are also AI-written drafts that no subject expert has read.

## Pending owner review (Task 8 drafts)

Imported 2026-12-18 with `scripts/import-book.ts` from the rendered pages of Chapter 1, "Understanding the Derivative" (sections 1.1 to 1.8, one section per lesson), into `content/mathematics/understanding-the-derivative/`. The lesson text is the book's own, converted to markdown. The concepts (`content/mathematics/concepts.yaml`), lesson objectives, exercises, rubrics and reference answers are drafts written by Claude (not OpenAI). Prompts are adapted from the book's activities. Every numeric reference answer was re-checked by computation.

**These drafts are not published to the remote project until the owner approves them at Task 17.** Local publishes for testing are fine.

| # | Lesson (slug) | Concepts | Exercise keys (check, then end_check) |
|---|---|---|---|
| 1 | §1.1 `how-do-we-measure-velocity` | average-velocity, instantaneous-velocity | check-average-velocity, check-instantaneous-velocity; end-average-vs-instantaneous, end-falling-ball |
| 2 | §1.2 `the-notion-of-limit` | limit, instantaneous-velocity | check-limit-algebra, check-velocity-as-limit; end-limit-meaning, end-limit-conjugate |
| 3 | §1.3 `the-derivative-of-a-function-at-a-point` | average-rate-of-change, derivative-at-a-point | check-derivative-definition; end-linear-rates, end-derivative-meaning |
| 4 | §1.4 `the-derivative-function` | derivative-function | check-derivative-formula; end-slopes-to-heights, end-derivative-reciprocal |
| 5 | §1.5 `interpreting-estimating-and-using-the-derivative` | derivative-units, central-difference | check-derivative-units, check-central-difference; end-potato-prediction, end-fuel-consumption |
| 6 | §1.6 `the-second-derivative` | increasing-decreasing, second-derivative, concavity | check-increasing-decreasing, check-second-derivative, check-concavity; end-potato-concavity, end-acceleration |
| 7 | §1.7 `limits-continuity-and-differentiability` | one-sided-limits, continuity, differentiability | check-one-sided-limits, check-continuity, check-differentiability; end-differentiable-implies-continuous, end-limit-vs-continuity |
| 8 | §1.8 `the-tangent-line-approximation` | tangent-line, local-linearization | check-tangent-line, check-local-linearization; end-over-or-under, end-linearization-estimate |

Points for the owner to decide:

- **One check per major section.** "Major section" was read as each numbered teaching subsection. The Introduction (a preview activity), Summary and Exercises subsections were left out. Total: 16 checks and 16 end checks.
- **Worked-example solutions are kept** (amended 2026-12-18). The solutions to the 8 worked Examples in Chapter 1 (1.1.1, 1.2.3, 1.2.4, 1.3.8, 1.5.2, 1.5.3, 1.5.5, 1.8.2) appear right after each Example, under a "**Solution.**" lead-in. Hints, answers and solutions attached to Activities and Exercises are still stripped; the rendered book shows none, because their answers are in its appendix.
- **Two end checks are our own parallel problems (fix round 1, 2026-12-18).** `end-falling-ball` and `end-derivative-meaning` first repeated Examples 1.1.1 and 1.3.8, whose solutions are in the reading. They now test the same skill with new numbers: $s(t) = 100 - 16t^2$ at $t = 1$ (answer $-32$ ft/s) and $f(x) = 3x^2 - x$ at $x = -1$ (answer $-7$). They are not from the book, so check them as original writing.
- **Interactive exercises.** WeBWorK exercises (5 to 9 per section) are replaced by one line: "Interactive exercise omitted; see the original section." The static exercises are kept.
- **Images are hotlinked** from activecalculus.org (absolute URLs). Each keeps its alt text ("described in detail following the image") followed by the book's own image description. Check individual figure credits before copying images to our own storage.
- **Lettered lists keep their letters** (fix round 2, 2026-12-19). The book's (a), (b), (c) lists are imported as bullets labelled "(a)", "(b)", "(c)", because the text refers back to those letters ("Conditions (a) and (b)…"). Plain numbered lists stay numbered.
- **Book errors are corrected in place**, each followed by an italic "_Polymathers correction: the original reads "…"._" note. They are listed under Errata below. Re-running the importer over these lessons would undo the corrections, so re-apply them after any re-import.

### Errata (Active Calculus 2e, Chapter 1)

Each of these was found in the book's own HTML (they are not import errors) and confirmed by computation. Report them upstream.

| Section | Original text | Correction | Why |
|---|---|---|---|
| §1.2, Example 1.2.4(b) solution | $g(3 \cdot 10^{-k}) = \sin\left(\frac{10^k \pi}{3}\right) = \frac{\sqrt{3}}{2} \approx 0.866025$, so the data "suggests that the value of the limit is $\frac{\sqrt{3}}{2}$" | $-\frac{\sqrt{3}}{2} \approx -0.866025$ in both places | $10^k$ leaves remainder 4 when divided by 6, so $\frac{10^k \pi}{3}$ is $\frac{4\pi}{3}$ plus a multiple of $2\pi$, and $\sin\frac{4\pi}{3} = -\frac{\sqrt{3}}{2}$ (checked numerically for $k = 1, 2, 3$). The conclusion, that there is no limit at 0, still holds. |
| §1.5, text after Figure 1.5.7 | data points "… and $(3,3.265)$" | $(3,3.625)$ | Example 1.5.5 gives $f(3) = 3.625$, and the slopes in the same paragraph use it. |
| §1.6, Table 1.6.10 | $F'(10) = 3.805$, $F'(30) = 2.065$ | $3.835$, $2.035$ | The text says the table holds central differences of Table 1.6.9: $(141.7 - 65)/20 = 3.835$ and $(182.4 - 141.7)/20 = 2.035$. The table's other entries match (1.35 is 1.345 rounded). |
| §1.7, Definition 1.7.1 | "We call $L_1$ the right-hand limit" | $L_2$ | $L_2$ is the limit from the right, defined just before; $L_1$ is the left-hand limit. |
| §1.7, Figure 1.7.2 description | "$g$ is the linear function $\frac{x}{2} + \frac{3}{x}$" | $\frac{x}{2} + \frac{3}{2}$ | $\frac{x}{2} + \frac{3}{x}$ is not linear. $\frac{x}{2} + \frac{3}{2}$ tends to 2 as $x \to 1$, which matches the text: no jump at 1, and the oscillation is shifted 2 units up. |
| §1.7, Preview Activity 1.7.1 figure description (appears 3 times) | parabola "passing through points $(-2,1)$"; filled point $(-1,1)$ "so that $f(1) = 1$" | $(-2,-1)$; $f(-1) = 1$ | The parabola with vertex $(0,-4)$ through $(1,-3.25)$ is $y = -4 + 0.75x^2$, so it passes through $(-2,-1)$, matching the text's right-hand limit of $-1$ at $a = -2$. The filled point sits at $x = -1$, and $f(1) = -3.25$ on the next piece. |

Also in the book but not corrected here, because they do not change the maths (all seen in the lesson text): §1.1 figure description "A = (0.8, s(0.8))" should be B; §1.4 figure description "On the left, the graph of f'" should be "On the right"; §1.7 blank-axes description gives "the values of x" twice, and the second should be y; §1.3 and §1.4 grid descriptions give "-3.5 to -3.5" (presumably -3.5 to 3.5); §1.2 "betweem".
