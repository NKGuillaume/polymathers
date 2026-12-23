---
slug: too-many-paths
title: Too many paths
objectives:
- Work out how quickly the number of paths grows
- Use what you know to search only a small part
concepts:
- search-explosion
- selective-search
exercises:
- key: search-explosion-recall-1
  concept: search-explosion
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to the number of paths with each additional step?
  options:
  - text: It is multiplied
    correct: true
  - text: It grows by one
    note: One path more would be no problem. Each path splits into several.
  - text: It stays the same
    note: It would, if there were only one choice at each step.
  reference_answer: This is why the numbers get out of hand after a few steps.
  difficulty: 1
- key: search-explosion-recall-2
  concept: search-explosion
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Four choices at each step, and five steps. How many paths are there?
  answer: 1024
  tolerance: 0
  reference_answer: 4 × 4 × 4 × 4 × 4.
  difficulty: 1
- key: search-explosion-apply-1
  concept: search-explosion
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A puzzle has 10 steps with 4 choices each. Which change helps most?
  options:
  - text: A rule that excludes 2 choices at each step
    correct: true
  - text: A computer that is 100 times faster
    note: About a million paths become the work of 10,000. The rule leaves only 1,024.
  - text: Somebody who tells you the first step
    note: This leaves 262,144 paths. The rule leaves only 1,024.
  reference_answer: Fewer choices at *each* step changes the number that is multiplied.
  difficulty: 2
- key: selective-search-recall-1
  concept: selective-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a heuristic useful?
  options:
  - text: It tells you what you can ignore
    correct: true
  - text: It guarantees the best answer
    note: It does not. That is the price you pay.
  - text: It looks at every case, but faster
    note: Its strength is that it looks at few cases.
  reference_answer: Most of the space is never visited.
  difficulty: 1
- key: selective-search-recall-2
  concept: selective-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does no heuristic help?
  options:
  - text: When no state gives a clue about others
    correct: true
  - text: When the space is very large
    note: Large spaces are just where heuristics are needed.
  - text: When you know a lot about the task
    note: Knowledge is what heuristics are made of.
  reference_answer: A perfect lock gives no hint that you are close.
  difficulty: 1
- key: selective-search-apply-1
  concept: selective-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A selective search has found no solution. What do you know for certain?
  options:
  - text: That the places you looked at do not contain one
    correct: true
  - text: That there is no solution
    note: Only an exhaustive search could tell you that.
  - text: That your heuristic is wrong
    note: It may be a good rule that failed this once.
  reference_answer: You left something out on purpose, and the solution may be there.
  difficulty: 2
- key: selective-search-connect-1
  concept: selective-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program must check a setting that takes one of 256 values. A mistake would be dangerous. Selective or
    exhaustive?
  options:
  - text: Exhaustive, as the space is small
    correct: true
  - text: Selective, as people always search in that way
    note: People do so when they must. Here it is not needed.
  - text: Neither, as 256 cases are far too many
    note: For a program this is the work of a moment.
  reference_answer: Leave things out only when you cannot afford to look at them all.
  difficulty: 3
- key: search-explosion-do-1
  concept: search-explosion
  kind: check
  dimension: application
  format: blanks
  prompt: A lock has 3 dials with the digits 0 to 9. That makes 1,000 codes.
  text: With one more dial there are {{10,000}} codes. At ten codes a minute, trying all of them takes about {{17
    hours}}.
  decoys:
  - 1,010
  - 2,000
  - 17 minutes
  reference_answer: Each of the 1,000 old codes can now be followed by ten digits. 10,000 codes are 1,000 minutes.
  difficulty: 2
- key: search-explosion-do-2
  concept: search-explosion
  kind: check
  dimension: application
  format: sort
  prompt: Does one more of it *add* to the work, or *multiply* it?
  groups:
    Adds:
    - One more page in a book that you read
    - One more name on a list that you check
    Multiplies:
    - One more dial on a lock
    - One more fork, with 3 ways each, in every path of a maze
  reference_answer: If the new choice can be combined with all the old ones, the numbers multiply.
  difficulty: 2
- key: search-explosion-solve-3
  concept: search-explosion
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each step offers 3 choices, and there are 5 steps. The program should print 243, the number of paths.
    Find the line to fix.
  code: true
  lines:
  - choices = 3
  - paths = 1
  - 'for step in range(5):'
  - '    paths = paths + choices'
  - print(paths)
  wrong: 3
  fix: '    paths = paths * choices'
  decoys:
  - '    paths = choices'
  - '    paths = choices * 5'
  reference_answer: 'Every path splits into three at each step: 3, 9, 27, 81, 243.'
  difficulty: 2
- key: selective-search-do-1
  concept: selective-search
  kind: check
  dimension: application
  format: sort
  prompt: You have lost your keys at home. Which ways of searching use what you know?
  groups:
    Uses what you know:
    - Start where you put your bag down yesterday
    - Look in the coat that you wore last
    Ignores what you know:
    - Open every drawer, from the top floor down
    - Search the rooms in alphabetical order
  reference_answer: A clue about where to look saves most of the work. That is the whole idea of selective search.
  difficulty: 2
- key: selective-search-do-2
  concept: selective-search
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the comparison.
  text: A rule of thumb is quick because it leaves out {{most of the space}}. In return, it gives no {{guarantee}}.
    If you must be certain, the search has to be {{exhaustive}}.
  decoys:
  - clue
  - lucky
  reference_answer: You pay for speed with certainty.
  difficulty: 2
- key: selective-search-solve-3
  concept: selective-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: An error appeared today in a program with 200 files. Find the poor step in this plan, and fix it.
  lines:
  - Note when the error appeared for the first time.
  - 'List the files that were changed today: there are four.'
  - Read all 200 files, starting with the letter A.
  - If nothing is found there, search more widely.
  wrong: 2
  fix: Read the four changed files first.
  decoys:
  - Read the longest of the 200 files first.
  - Pick files at random until one looks wrong.
  reference_answer: The date is a clue. It shrinks the space from 200 files to 4, and the last step covers the case
    that the clue misleads.
  difficulty: 2
---

## One more dial {#search-explosion}
<!-- locator: Idea 1 -->
<!-- concept: search-explosion -->
<!-- level: beginner -->

A bicycle lock with three dials has 1,000 codes. Add one dial. Now it has not 1,001 codes, and not 2,000, but 10,000.

Each new step *multiplies*. This is why "just try everything" sounds good and fails.

Say you test ten codes a minute. Three dials take less than two hours. Four dials take almost 17 hours. Six dials take 69 days, day and night.

<!-- level: intermediate -->

If there are $b$ choices at each step and $d$ steps, there are $b^d$ paths.

| Choices | Steps | Paths |
|---|---|---|
| 3 | 5 | 243 |
| 3 | 10 | 59,049 |
| 10 | 10 | 10,000,000,000 |

Take DONALD + GERALD = ROBERT. The solvers were told that D is 5. This leaves nine digits for nine letters, or 362,880 ways.

People go through about ten states of knowledge a minute, as the authors estimated from what solvers said aloud. At this pace, trying every way takes 25 days without sleep. Many people solve the puzzle in ten minutes. So they must be doing something else.

<!-- level: advanced -->

For a person, "large" begins early. A space with a few thousand states might as well be endless.

But size is not the same as difficulty. The Tower of Hanoi with four discs has only 81 arrangements, and adults still find it a real problem. And a huge space can be easy, if some clue tells you at once where to look. What makes a problem hard is the amount of search that is left *after* you have used what you know.

Faster machines help less than one would think. With ten choices at each step, a computer that is ten times faster looks just one step further ahead in the same time.


## Where not to look {#selective-search}
<!-- locator: Idea 2 -->
<!-- concept: selective-search -->
<!-- level: beginner -->

Your keys are gone. Do you search the house from the roof down, every drawer?

No. You go to the hall, where you put down your bag. Then to yesterday's coat.

You look at five places out of five hundred. It may fail, for they might be in the fridge. But mostly it works.

A rule of thumb like this is called a **heuristic**. Its strength lies in all the places where you do *not* look.

<!-- level: intermediate -->

A **heuristic** is a rule that usually helps, without a guarantee. Searching with heuristics is **selective search**, and it is the central idea of the theory: people solve problems by looking at a small, promising part of the space.

The authors' first program for logic shows the effect. For its harder proofs it looked at trees of about 50 branches. Trying everything would have meant numbers with hundreds of digits.

Where do the clues come from? From the **structure** of the task. If a space had none, as with a perfect lock, nothing could replace trying. As soon as one state tells you something about others, you can search with your eyes open.

<!-- level: advanced -->

Here "heuristic" means a guide for *search*. In the lesson on judgement in *Mind and Behaviour*, it means a shortcut for *estimating*, such as "what comes to mind easily must be common". The two are related: both save effort and both can mislead.

The price is that a solution may be missed. An exhaustive search that finds nothing proves that there is nothing. A selective one proves only that you have not found it.

So the choice depends on the task. If a mistake is costly and the space is small, try everything. Tests with all inputs from 0 to 255 are a good example. In most other cases, the question is not whether to leave things out, but which.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Human problem solving: The state of the theory in 1970](https://doi.org/10.1037/h0030806), Simon and Newell (1971), on the size of problem spaces.
- [Computer Science as Empirical Inquiry: Symbols and Search](https://doi.org/10.1145/360018.360022), Newell and Simon's Turing lecture (1976), on search and how to limit it.
