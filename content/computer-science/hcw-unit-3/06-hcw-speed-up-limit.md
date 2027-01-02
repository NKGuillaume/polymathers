---
slug: hcw-speed-up-limit
title: The limit of a speed-up
objectives:
- Work out what speeding up one part saves in total
- Choose the part that is worth speeding up
concepts:
- hcw-speed-up
exercises:
- key: the-new-unpacker
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: steps
  solved:
  - Only one part changes. Leave the other number as it is.
  - New total = the part that stayed + the faster part.
  - 'Smaller case: 10 s, of which 5 get twice as fast. 5 + 2.5 = 7.5 s.'
  parts:
  - kind: number
    ask: How many seconds does unpacking take now?
    right: 2
    slips:
    - t: 3
      note: 3 is how many times faster it got.
    reply: 6 ÷ 3 = 2.
  - kind: number
    ask: How many seconds does the level take to start now?
    right: 6
    slips:
    - t: 2
      note: Downloading still has to happen.
    - t: 3.33
      note: That divides everything by 3, downloading as well.
    reply: 2 + 4 = 6.
  - kind: number
    ask: Suppose unpacking took no time at all. How many seconds would it take to start?
    right: 4
    slips:
    - t: 0
      note: Downloading is still there.
    reply: That’s the limit. No unpacker in the world gets below it.
  prompt: 'Starting a game level takes 10 seconds: 6 for unpacking, 4 for downloading. A new unpacker is **three
    times** as fast.'
  reference_answer: From 10 to 6 seconds, and never below 4.
  difficulty: 2
- key: the-new-unpacker-2
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: steps
  solved:
  - Only one part changes. Leave the other number as it is.
  - New total = the part that stayed + the faster part.
  - 'Smaller case: 10 s, of which 5 get twice as fast. 5 + 2.5 = 7.5 s.'
  parts:
  - kind: number
    ask: How many minutes does rising take now?
    right: 20
    slips:
    - t: 4
      note: 4 is how many times faster it got.
    reply: 80 ÷ 4 = 20.
  - kind: number
    ask: How many minutes does the bread take now?
    right: 60
    slips:
    - t: 20
      note: It still has to be baked.
    - t: 30
      note: That divides everything by 4, baking as well.
    reply: 20 + 40 = 60.
  - kind: number
    ask: Suppose the dough didn’t have to rise at all. How many minutes would the bread take?
    right: 40
    slips:
    - t: 0
      note: Baking is still there.
    reply: That’s the limit for any yeast.
  prompt: 'Baking bread takes 120 minutes: 80 for rising, 40 for baking. New yeast makes the dough rise **four times**
    as fast.'
  reference_answer: From 120 to 60 minutes, and never below 40.
  difficulty: 2
  case_of: the-new-unpacker
- key: which-part-first
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: sort
  groups:
    Saves more than 200 ms:
    - The database gets twice as fast
    - The pictures get ten times as fast
    Saves less:
    - The text gets a hundred times as fast
    - The database gets a tenth faster
  replies:
  - piece: The text gets a hundred times as fast
    note: There are only 50 ms in there. You can’t save more than that.
  - piece: The database gets twice as fast
    note: Half of 700 is 350.
  prompt: 'A page takes 1,000 ms: 700 for the database, 250 for pictures, 50 for the text. Sort the offers by what
    they save.'
  reference_answer: 'Savings: 350, 225, 49.5 and about 64 ms. The share counts at least as much as the factor.'
  difficulty: 2
- key: which-part-first-2
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: sort
  groups:
    Saves more than an hour:
    - A train that is a quarter faster
    - No waiting at all
    Saves less:
    - A bike, five times as fast as walking
    - Waiting only half as long
  replies:
  - piece: A bike, five times as fast as walking
    note: Walking is only half an hour. It can’t save more.
  - piece: A train that is a quarter faster
    note: 8 ÷ 1.25 = 6.4, so 1.6 hours less.
  prompt: 'A trip takes 10 hours: 8 by train, 1.5 waiting, 0.5 walking. Sort the ideas by what they save.'
  reference_answer: 'Savings: 1.6, 1.5, 0.4 and 0.75 hours. A small gain in a large part beats a large gain in a
    small one.'
  difficulty: 2
  case_of: which-part-first
- key: four-cores
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Split the time in two: the part that can be shared out, and the part that can’t.'
  - Only the first part is divided by the number of cores.
  - 'Smaller case: 10 s, half of it can be shared. Two cores: 5 + 2.5 = 7.5 s.'
  parts:
  - kind: number
    ask: How many seconds on 4 cores?
    right: 40
    slips:
    - t: 25
      note: That shares out everything, the 20 seconds as well.
    - t: 20
      note: That’s only the shared part.
    reply: 80 ÷ 4 + 20 = 40.
  - kind: number
    ask: How many times as fast is that?
    right: 2.5
    slips:
    - t: 4
      note: Four cores, but not four times.
    - t: 60
      note: That’s the seconds saved. Divide old by new.
    reply: 100 ÷ 40 = 2.5.
  - kind: number
    ask: With more and more cores, how many times as fast can it get at most?
    right: 5
    slips:
    - t: 80
      note: Think of the shared part as 0 seconds. What’s left?
    reply: 100 ÷ 20 = 5. The file sets the limit.
  prompt: Filtering a film takes 100 seconds on one core. 80 of them can be shared among cores. The other 20, reading
    and writing the file, can’t.
  reference_answer: 80% can be shared, and that gives 2.5 times with 4 cores, and 5 times at most.
  difficulty: 2
- key: four-cores-2
  concept: hcw-speed-up
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Split the time in two: the part that can be shared out, and the part that can’t.'
  - Only the first part is divided by the number of cores.
  - 'Smaller case: 10 s, half of it can be shared. Two cores: 5 + 2.5 = 7.5 s.'
  parts:
  - kind: number
    ask: How many minutes with 3 people?
    right: 30
    slips:
    - t: 20
      note: That shares out everything, the 15 minutes as well.
    - t: 15
      note: That’s only the shared part, or only the rest.
    reply: 45 ÷ 3 + 15 = 30.
  - kind: number
    ask: How many times as fast is that?
    right: 2
    slips:
    - t: 3
      note: Three people, but not three times.
    reply: 60 ÷ 30 = 2.
  - kind: number
    ask: With more and more helpers, how many times as fast can it get at most?
    right: 4
    slips:
    - t: 45
      note: Think of the shared part as 0 minutes. What’s left?
    reply: 60 ÷ 15 = 4. The bags set the limit.
  prompt: Sorting a mountain of mail takes 60 minutes alone. 45 of them can be shared among helpers. The other 15,
    fetching and handing out the bags, can’t.
  reference_answer: Three quarters can be shared, and that gives at most 4 times.
  difficulty: 2
  case_of: four-cores
- key: speed-recall-1
  concept: hcw-speed-up
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the rule.
  reference_answer: Share first, factor second.
  difficulty: 1
  text: Speeding up one part saves time only in {{that part}}. What’s left sets the {{limit}}. So look first at
    the {{largest}} part.
  decoys:
  - every part
  - start
  - newest
- key: speed-recall-2
  concept: hcw-speed-up
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A job takes 20 s. A quarter of it gets so fast that it takes no time at all. How many seconds are left?
  reference_answer: A quarter of 20 is 5, and 20 − 5 = 15.
  difficulty: 1
  answer: 15
  tolerance: 0
  unit: s
- key: speed-apply-1
  concept: hcw-speed-up
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Opening a document takes 12 s: 9 for spell-checking and 3 for drawing. Spell-checking gets 3 times as
    fast. How many seconds does it take now?'
  reference_answer: 9 ÷ 3 + 3 = 6.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: s
- key: speed-apply-2
  concept: hcw-speed-up
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Tests take 50 minutes. 40 of them can be split over machines. How many minutes do they take on 8 machines?
  reference_answer: 40 ÷ 8 + 10 = 15.
  difficulty: 2
  answer: 15
  tolerance: 0
  unit: min
- key: speed-distinguish-1
  concept: hcw-speed-up
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: After a first repair, a page spends 100 ms on the database and 300 ms on pictures. Before, the database
    took 900 ms. A colleague wants to go on with the database, since it was the largest part. What do you say?
  reference_answer: The shares change after every repair. Measure again each time.
  difficulty: 3
  options:
  - text: The largest part is a different one now
    correct: true
  - text: Right, it has proved to be the slow part
    note: It **was**. What are the numbers now?
  - text: It doesn’t matter which one you take next
    note: Halving one saves 50 ms, halving the other 150.
- key: speed-transfer-1
  concept: hcw-speed-up
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A family spends 2,000 a month: 1,200 for rent, 600 for food, 200 for everything else. Somebody suggests
    cutting “everything else” by half. What is the most that plan can save?'
  reference_answer: A large cut in a small part is a small cut in the whole.
  difficulty: 2
  options:
  - text: 100, which is 5% of the total
    correct: true
  - text: 1,000, which is half of the total
    note: Only the 200 are halved.
  - text: 200, since that part disappears
    note: It’s cut by half, and not to nothing.
---

## What’s left {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-speed-up -->
<!-- short -->

<!-- figure: 1 -->

### Faster and faster
<!-- figure: 2 -->

### One more week
<!-- figure: 3 -->

<!-- task: the-new-unpacker -->

<!-- task: which-part-first -->

## More cores {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-speed-up -->
<!-- short -->

### The big machine
<!-- figure: 4 -->

<!-- task: four-cores -->

### Tell a friend
A faster car helps on the motorway. It doesn’t help in front of the closed bridge.

Next puzzle: saving one score takes 11 ms, and saving 100 at once takes 110. Why doesn’t everybody always save 100 at once?

## Amdahl’s law {#full-1}
<!-- locator: Full text -->

A job takes time in several parts. If you speed up one of them, the others stay as they were.

New time = time of the other parts + old time of this part ÷ factor.

Say a job takes 100 seconds, and one part with a share of 80% gets 4 times as fast. Then it takes 20 + 80 ÷ 4 = 40 seconds, which is 2.5 times as fast. With a factor of a thousand, it would take a bit over 20 seconds. So 100 ÷ 20 = 5 is the limit.

The same sum works for more cores: the part that can be shared out is divided by the number of cores. In practice it’s a bit worse, because the cores also have to share memory and wait for one another.

## How to use it {#full-2}
<!-- locator: Full text -->

**Measure before you start.** People are bad at guessing where a program spends its time. A profiler tells you.

**Work out the limit first.** Set the part to zero. If the total is still too slow, this part is the wrong one, however good your idea is.

**Measure again afterwards.** When one part shrinks, the shares of the others grow. Yesterday’s list of slow parts is out of date.

There’s a friendlier side, too: with more cores you can take on a larger job. If the shared part grows with the job and the rest stays the same size, many cores are worth it after all.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Amdahl’s law](https://en.wikipedia.org/wiki/Amdahl%27s_law) on Wikipedia, with a graph of the limits.
- [The Python Profilers](https://docs.python.org/3/library/profile.html) shows how to find out where a Python program spends its time.
