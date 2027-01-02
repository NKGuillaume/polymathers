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

## Tasks inside a lesson

A block in the tasks draft starts with `c` (inside the lesson) or `e1` to `e5` (checkpoint, with its difficulty; `d` asks to tell ideas apart, `t` to use one somewhere new), then the format: `blanks`, `fix`, `order`, `sort`, `link`, `choice` or `number`. Add ` code` to the first four for code. Every idea still needs two tasks that are not `choice` or `number`.

`choice` takes one `+ right answer` and lines `- wrong answer :: why it is wrong`. `number` takes `# answer | tolerance | unit` (the unit may be left out) and `% sum`, which must compute the answer.

A line `~ piece :: note` is a reply that learners see when they put this piece in a wrong place. In `blanks`, `~ piece | 2 :: note` replies only in the second gap. In `order`, `- piece` adds a wrong piece, which must have a reply, and `~ piece | before | other piece :: note` replies when a piece stands before one that it must follow. An `order` task accepts only the order as written. When others are right too, say what must come first with lines `^ first piece | later piece`: every order that keeps to them is right.

`link` asks which things belong together. It takes 3 to 8 short items, one to a line `: item`, and every right line between two of them as `& item | other item`. The direction does not count. The prompt must say what a line means, and at least one pair must not belong. `~ item | to | other item :: note` replies when that line is missing or drawn by mistake, so write a note that is true both ways.

```
c number
? How many pairs can 5 boards form?
# 10 | 0 | pairs
% 5 * 4 / 2
= Each of 5 boards meets 4 others, and each pair is counted twice.

c order
? Put the round in order.
: Hear the problem
: Agree on a plan
: Write the code
- Ask for the solution
~ Ask for the solution :: The solution is your part.
~ Write the code | before | Agree on a plan :: Without a plan, you may solve another problem.
= The plan comes before the code.
```

## Questions in steps

A question with `format: steps` is written straight into the lesson file. It has up to four `parts`, each a `choice`, `line`, `fix`, `number`, `place` or `order`, and may show a `plane` or `code` beside them. The fields are in `lib/content/stepped.ts`, and `tests/fixtures/content/math/working-arrows` has a small one. An `order` part with more than one right order lists `before` pairs, first piece then later piece. A `fix` also accepts a typed line: list other right ways to write it under `typed`, and likely wrong ones under `slips`. A line in neither list is not judged; the learner picks the piece instead, and the server logs the line so it can be added.

## A second case

A learner who misses a task gets a different question on the same idea until one is right. Write one or more cases of the task for this: a check with its own key and `case_of: <key of the task>`. When the cases run out, the lesson lends easy checkpoint questions. `tests/unit/lessons.test.ts` fails when two misses on one idea would repeat a question, and says where to write a case.

## A pathway in units

A long pathway can be written one unit at a time. Each unit after the first has a folder of its own beside the pathway, with its lessons from 01, its `concepts.yaml` and its figures file. Instead of `pathway.yaml` it has a `unit.yaml` with the slug of the `pathway` and the number of the `unit`. The loader puts its lessons after those of the units before it. Name the unit in `lib/parts.ts`, by its first lesson.

## Figures

`content/figures/<pathway>.yaml` maps a concept slug to a figure, or to a list: two at most, or up to twelve when the lesson places each one itself. Figures are data: the kinds and their fields are in `lib/content/figure.ts`, and `components/lesson/Figure.tsx` draws them in both themes. Each is shown on its own screen after the text of the idea, and on the reading page.

Eleven kinds ask the learner to act. A `board` is a grid whose arrow is dragged, or whose arrows are stretched by dials, with one to three goals. A `machine` is a grid that a matrix bends: the learner drags where [1, 0] and [0, 1] land, or presses moves and undo. A `motion` is a graph with one point for each second, dragged up and down, and a runner who moves the way the line goes; with `of: velocity` the line is the velocity and the runner moves by the area under it. A `sheet` is a table whose cells are tapped and which can be flipped. A `clues` picture draws equations as lines: the learner drags a spot, turns a number with a dial or takes one row from another. A `shadow` drops an arrow, or several dots, onto a line: the learner drags the arrow, the line or the spot on it. A `fit` is a line through dots with a square on every miss: the learner moves its ends, or one dot while the best line follows. A `crowd` is 100 people with two yes-or-no facts, one shown by shape and one by color: dials change how many have both, or what share of each group has the second fact, and buttons fade everybody outside one group. A `values` picture is a few numbers, each with a slider on one shared axis: the mean, the median and the spread move along. A `draws` picture lets luck play: each press draws samples, ranges or shuffles and piles the results up, always in the same order for the same `seed`. An `ask` is a question that is never graded: with `guess` it is asked before the idea, and a later one can reply to it with `after`.

To decide the order of the screens, mark the section `<!-- short -->` and put `<!-- figure: 2 -->` (the second figure of the section's idea) and `<!-- task: key -->` where each one goes. Text before a figure stands beside it, and `### Title` gives a screen its own title. A `<!-- short -->` section is left out of the reading page, so write the full text in a section of its own.

    npx tsx scripts/authoring/figures.cts content/figures/algebra.yaml --out <folder>

draws them in a browser at three widths, reports text that overflows or collides, and writes contact sheets. Look at the sheets too: the script cannot tell whether a drawing is right.

Pictures live in `public/figures/` with their maker, licence and source page in the YAML. Use only public domain, CC0, CC BY or CC BY-SA files, and check the licence on the source page.
