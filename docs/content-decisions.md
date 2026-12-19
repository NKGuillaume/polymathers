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
- **Book data quirk.** In §1.6, Table 1.6.10 lists F'(10) = 3.805 and F'(30) = 2.065, but central differences of Table 1.6.9 give 3.835 and 2.035. The drafted exercises avoid those two values.
