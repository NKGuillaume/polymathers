# Writing a pathway

Drafts are plain text; two scripts turn them into `content/`. `example.txt` and `example.tasks.txt` are the drafts of `meditations`.

```bash
python scripts/authoring/build.py . draft.txt                          # lessons, concepts, choice, number and typed recall questions
python scripts/authoring/tasks.py . draft.tasks.txt <subject> <pathway>  # hands-on tasks
```

Run both, in this order. `build.py` checks number answers and code output, the size of each question bank, sources and long dashes, and writes the pathway's own `concepts.yaml`. An idea is defined once, in the pathway that teaches it first. To teach it again elsewhere, leave out its `CONCEPT` line and use its short name in `SEC`: learners keep one shared progress on it. It overwrites that pathway's lessons, so edit the draft, not the output. Needs Python 3 and PyYAML.

A recall question (`Q r1`) can be typed in place of chosen. In a new lesson, at most 1 in 4 recall questions may be multiple choice, so type most of them; `tests/unit/recall-choice.test.ts` checks this. Under the prompt, write the sentence after `: ` with each gap as `{{answer}}`, or `{{answer | other spelling}}`. Capital letters count, so list those spellings too. A line `- wrong | wrong` adds pieces to the word bank that opens after two misses, and `= ` gives the reference answer. Outside code, a whole number from zero to twenty also counts in the other form (`5` and `five`), and a gap answered in digits opens the number pad.

```
Q r1
Work out the value.
: If $k = 5$, then $3 + 2k$ equals {{13}}.
- 30 | 11
= $3 + 10 = 13$.
```

A pathway with code tasks can have a `proofs` folder beside its lessons, as `code-patterns` does, with one file for each part. This runs every task shown as code and tries the wrong answers too. `npm run prove` does it for every pathway with a `proofs` folder, and CI runs that on every pull request. For one pathway:

```bash
python scripts/authoring/prove.py . <subject> <pathway>
```

A pathway that adapts an openly licensed work needs a line `ADAPTED <title> by <maker>, <licence> (<link>)` under `PATHWAY`: it puts the credit that the licence asks for in the source, in place of "No text was copied".

## Figures

`content/figures/<pathway>.yaml` maps a concept slug to a figure, or to a list of two (a diagram and a picture). Figures are data: the kinds and their fields are in `lib/content/figure.ts`, and `components/lesson/Figure.tsx` draws them in both themes. Each is shown on its own screen after the text of the idea, and on the reading page.

    npx tsx scripts/authoring/figures.cts content/figures/algebra.yaml --out <folder>

draws them in a browser at three widths, reports text that overflows or collides, and writes contact sheets. Look at the sheets too: the script cannot tell whether a drawing is right.

Pictures live in `public/figures/` with their maker, licence and source page in the YAML. Use only public domain, CC0, CC BY or CC BY-SA files, and check the licence on the source page.
