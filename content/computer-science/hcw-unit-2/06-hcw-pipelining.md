---
slug: hcw-pipelining
title: Pipelining
objectives:
- Work out how long a row of instructions takes when they overlap
- Spot the instruction that makes the others wait
concepts:
- hcw-pipeline
exercises:
- key: count-the-steps
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: steps
  solved:
  - The first one needs all its stages. After that, one more finishes at every step.
  - 'Draw it: write one row for each instruction, each shifted one step to the right.'
  - 'Smaller case: 2 instructions with 3 stages. In turn 6 steps, overlapping 4.'
  parts:
  - kind: number
    ask: How many steps without overlap?
    right: 24
    slips:
    - t: 10
      note: That’s with overlap.
    reply: 8 × 3 = 24.
  - kind: number
    ask: How many steps with overlap?
    right: 10
    slips:
    - t: 8
      note: Nearly. When the eighth starts, it still needs its other two stages.
    - t: 11
      note: The first needs 3, and then 7 more finish, one per step.
    reply: 3 for the first, and 1 for each of the other 7.
  - kind: choice
    ask: How long does a **single** instruction take now?
    right:
    - 3 steps, as before
    wrong:
    - t: 1 step
      note: One **finishes** per step. But each still goes through three stages.
    - t: 2 steps
      note: No stage was left out.
    reply: Each one is as slow as before. There are just more of them under way.
  prompt: 'A core has 3 stages: fetch, decode, execute. Each takes one step. A program has 8 instructions, and none
    has to wait.'
  reference_answer: 3 + 7 = 10 steps instead of 24.
  difficulty: 2
- key: count-the-steps-2
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: steps
  solved:
  - The first one needs all its stages. After that, one more finishes at every step.
  - 'Draw it: write one row for each instruction, each shifted one step to the right.'
  - 'Smaller case: 2 instructions with 3 stages. In turn 6 steps, overlapping 4.'
  parts:
  - kind: number
    ask: How many steps without overlap?
    right: 100
    slips:
    - t: 24
      note: That’s with overlap.
    reply: 20 × 5 = 100.
  - kind: number
    ask: How many steps with overlap?
    right: 24
    slips:
    - t: 20
      note: Nearly. The last one still has to go through its other four stages.
    - t: 25
      note: The first needs 5, and then 19 more finish.
    reply: 5 for the first, and 1 for each of the other 19.
  - kind: choice
    ask: How long does a **single** instruction take now?
    right:
    - 5 steps, as before
    wrong:
    - t: 1 step
      note: One **finishes** per step. But each still goes through five stages.
    - t: 4 steps
      note: No stage was left out.
    reply: Each one is as slow as before. There are just more of them under way.
  prompt: A core has 5 stages, and each takes one step. A program has 20 instructions, and none has to wait.
  reference_answer: 5 + 19 = 24 steps instead of 100.
  difficulty: 2
  case_of: count-the-steps
- key: who-has-to-wait
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: sort
  groups:
    Has to wait:
    - '`a = b + c`, then `d = a + 1`'
    - '`x = load(p)`, then `y = x * 2`'
    Doesn’t have to:
    - '`a = b + c`, then `d = e + 1`'
    - '`x = load(p)`, then `y = z * 2`'
  replies:
  - piece: '`a = b + c`, then `d = e + 1`'
    note: It reads e, and the first one doesn’t touch e.
  - piece: '`x = load(p)`, then `y = x * 2`'
    note: Without x there’s nothing to double.
  prompt: Each pair runs one right after the other. Does the second one have to wait for the first one’s result?
  reference_answer: Look at what the second one reads. Did the first one just make it?
  difficulty: 2
- key: who-has-to-wait-2
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: sort
  groups:
    Has to wait:
    - '`n = n + 1`, then `m = n`'
    - '`s = a * b`, then `t = s - 4`'
    Doesn’t have to:
    - '`s = a * b`, then `t = a - 4`'
    - '`n = n + 1`, then `k = k + 1`'
  replies:
  - piece: '`s = a * b`, then `t = a - 4`'
    note: Both read a, and neither changes it.
  - piece: '`n = n + 1`, then `m = n`'
    note: m needs the new n.
  prompt: In each pair, the second line starts while the first is still under way. Does it have to wait for its
    result?
  reference_answer: Look at what the second one reads. Did the first one just make it?
  difficulty: 2
  case_of: who-has-to-wait
- key: the-wrong-guess
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: steps
  solved:
  - A wrong guess costs a fixed number of steps each time. Count the wrong guesses first.
  - How often is the `if` true? If the answer hardly ever changes, it’s easy to guess.
  - 'Smaller case: 10 guesses, half of them wrong, 15 steps each: 5 × 15 = 75 steps lost.'
  parts:
  - kind: number
    ask: The numbers are mixed, and half of the guesses are wrong. How many steps are lost?
    right: 7500
    slips:
    - t: 15000
      note: Only half of the guesses are wrong.
    - t: 15
      note: That’s one wrong guess.
    reply: 500 × 15 = 7,500.
  - kind: number
    ask: You sort the numbers first. Now only 2 guesses are wrong. How many steps are lost in the loop?
    right: 30
    slips:
    - t: 7500
      note: Count the wrong guesses, not all of them.
    reply: 2 × 15 = 30.
  - kind: choice
    ask: Why does sorting help the guessing?
    right:
    - The answer is “no” for a long time, then always “yes”
    wrong:
    - t: Small numbers are faster to compare
      note: Each comparison takes the same time.
    - t: The loop has fewer numbers to check
      note: It still checks all 1,000.
    reply: The core expects the same answer as last time. In a sorted list, that’s nearly always right.
  prompt: A core guesses how each `if` will turn out, and works ahead. A wrong guess costs 15 steps. A loop checks
    1,000 numbers with `if (n > 50)`.
  reference_answer: Same work, same numbers, and only the order is different.
  difficulty: 2
- key: the-wrong-guess-2
  concept: hcw-pipeline
  kind: check
  dimension: application
  format: steps
  solved:
  - A wrong guess costs a fixed number of steps each time. Count the wrong guesses first.
  - How often is the `if` true? If the answer hardly ever changes, it’s easy to guess.
  - 'Smaller case: 10 guesses, half of them wrong, 15 steps each: 5 × 15 = 75 steps lost.'
  parts:
  - kind: number
    ask: Color and black-and-white are mixed, and a third of the guesses are wrong. How many steps are lost?
    right: 4000
    slips:
    - t: 12000
      note: Only a third of the guesses are wrong.
    - t: 20
      note: That’s one wrong guess.
    reply: 200 × 20 = 4,000.
  - kind: number
    ask: You put all the color photos first. Now only 2 guesses are wrong. How many steps are lost in the loop?
    right: 40
    slips:
    - t: 4000
      note: Count the wrong guesses, not all of them.
    reply: 2 × 20 = 40.
  - kind: choice
    ask: Why does the order help the guessing?
    right:
    - The answer stays the same for a long time
    wrong:
    - t: Color photos are faster to check
      note: Each check takes the same time.
    - t: The loop has fewer photos to check
      note: It still checks all 600.
    reply: The core expects the same answer as last time.
  prompt: A core guesses how each `if` will turn out, and works ahead. A wrong guess costs 20 steps. A loop checks
    600 photos with `if (isColor)`.
  reference_answer: Same work, same photos, and only the order is different.
  difficulty: 2
  case_of: the-wrong-guess
- key: pipe-recall-1
  concept: hcw-pipeline
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: More under way, each as slow as before.
  difficulty: 1
  text: With a pipeline, a core {{starts}} the next instruction before the last one is {{finished}}. A single instruction
    doesn’t get {{faster}}.
  decoys:
  - skips
  - fetched
  - longer
- key: pipe-recall-2
  concept: hcw-pipeline
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Three stages, one step each, nothing has to wait. How many steps do 5 instructions take with overlap?
  reference_answer: 3 for the first, and 1 for each of the other 4.
  difficulty: 1
  answer: 7
  tolerance: 0
  unit: steps
- key: pipe-apply-1
  concept: hcw-pipeline
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Four stages, one step each. 10 instructions would take 13 steps. But twice, one has to wait 2 steps for
    a result. How many steps now?
  reference_answer: 13 + 2 × 2 = 17. Whatever waits also holds up everything behind it.
  difficulty: 2
  answer: 17
  tolerance: 0
  unit: steps
- key: pipe-apply-2
  concept: hcw-pipeline
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A loop adds only the numbers above 100. Which list does it finish soonest, if all have a million entries?
  reference_answer: The core guesses right nearly every time.
  difficulty: 2
  options:
  - text: One with all the small ones first
    correct: true
  - text: One with small and large taking random turns
    note: There, every other guess is wrong.
  - text: All three take the same time
    note: The work is the same. The guessing isn’t.
- key: pipe-distinguish-1
  concept: hcw-pipeline
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A core with a pipeline finishes one instruction per step. A chip has four simple cores that each finish
    one every four steps. Your program is one long chain: each instruction needs the result before it. Which one
    helps?'
  reference_answer: Overlap and extra cores both need work that is independent.
  difficulty: 3
  options:
  - text: Neither, since each has to wait
    correct: true
  - text: The pipeline, since it overlaps them
    note: It can only overlap what doesn’t wait.
  - text: The four cores, since they share the work
    note: Three would sit and wait for the fourth.
- key: pipe-transfer-1
  concept: hcw-pipeline
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: You have four loads of laundry. Washing, drying and folding take an hour each, and you have one of each
    machine and one table. What does starting the next load early change?
  reference_answer: Six hours instead of twelve. But a single shirt still takes three hours.
  difficulty: 3
  groups:
    Gets better:
    - The hour when all four are done
    - How long the dryer stands idle
    Stays the same:
    - The time from dirty to folded for one load
    - The work for each load
  replies:
  - piece: How long the dryer stands idle
    note: While load 2 is washing, load 1 is drying.
---

## Starting before the end {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-pipeline -->
<!-- short -->

<!-- figure: 1 -->

### Watch the overlap
<!-- figure: 2 -->

### Faster, or just more?
<!-- figure: 3 -->

<!-- task: count-the-steps -->

<!-- task: who-has-to-wait -->

## Guessing ahead {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-pipeline -->
<!-- short -->

### Which way?
<!-- figure: 4 -->

<!-- task: the-wrong-guess -->

### Tell a friend
Don’t wait until the first load is folded. But if the second one needs something from the first, no machine in the world helps.

Next puzzle: the core is ready, but the number it needs is still on its way from memory. How long can that take?

## Overlapping stages {#full-1}
<!-- locator: Full text -->

A core handles an instruction in stages, such as fetch, decode and execute. Each stage uses another part of the chip. Without overlap, two of the three parts would be idle all the time.

With a pipeline, the next instruction enters as soon as the first stage is free. If there are k stages and n instructions, and nothing waits, they take k + (n − 1) steps instead of k × n.

Two things get in the way. An instruction may need a result that isn’t finished, so it waits, and everything behind it waits as well. And after an `if`, the core doesn’t know yet what comes next.

## Guessing, and what it means for your code {#full-2}
<!-- locator: Full text -->

Real cores have far more stages than three, often 10 to 20, and they start several instructions at once. So a wrong guess throws a lot of started work away.

You’ll rarely need to think about it. Most of the time, the program spends longer waiting for memory, for the disk or for the network. But if a small loop runs a billion times over mixed data, an unpredictable `if` can cost more than the rest of the loop. Compilers know this and sometimes turn such an `if` into plain arithmetic. Measure before you change anything.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Branch prediction](https://en.wikipedia.org/wiki/Branch_predictor) on Wikipedia: how cores guess.
- [Why is processing a sorted array faster?](https://stackoverflow.com/questions/11227809/why-is-processing-a-sorted-array-faster-than-processing-an-unsorted-array) is a famous question with measurements.
