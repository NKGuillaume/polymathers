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
