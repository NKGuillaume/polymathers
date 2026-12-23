---
slug: counting-the-steps
title: Count, do not guess
objectives:
- Work out the best, worst and average number of steps
- Recognise harmonic numbers, and estimate their size
concepts:
- exact-step-counts
- harmonic-numbers
exercises:
- key: exact-step-counts-recall-1
  concept: exact-step-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the average case of a sorting method usually assume?
  options:
  - text: All orders are equally likely
    correct: true
  - text: The items are in nearly the right order
    note: Then the average for insertion sort would be much lower.
  - text: It is the best and the worst, divided by two
    note: This happens to fit here, but in general it is wrong.
  reference_answer: Change the assumption, and the average changes with it.
  difficulty: 1
- key: exact-step-counts-recall-2
  concept: exact-step-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Insertion sort meets a list of 5 different items, in reverse order. How many swaps does it make?
  answer: 10
  tolerance: 0
  unit: swaps
  reference_answer: Every pair is the wrong way round, and there are $\frac{5 \cdot 4}{2} = 10$ pairs.
  difficulty: 1
- key: exact-step-counts-apply-1
  concept: exact-step-counts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list of 1000 items is in order, except that the smallest item stands at the very end. How many swaps
    does insertion sort need?
  options:
  - text: '999'
    correct: true
  - text: '1'
    note: One swap with the first item would put another item in the wrong place. The method swaps neighbours only.
  - text: 499,500
    note: This is the worst case, in which every pair is wrong.
  reference_answer: The smallest item is in a wrong pair with each of the 999 others. All the other pairs are right.
  difficulty: 2
- key: harmonic-numbers-recall-1
  concept: harmonic-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $H_2$, the harmonic number for $n = 2$?
  answer: 1.5
  tolerance: 0.001
  reference_answer: $1 + \frac{1}{2} = 1.5$.
  difficulty: 1
- key: harmonic-numbers-recall-2
  concept: harmonic-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do harmonic numbers behave as $n$ grows?
  options:
  - text: They grow without limit, but slowly
    correct: true
  - text: They come closer and closer to 2
    note: That is the sum $1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots$, in which the terms halve.
  - text: They grow in proportion to $n$ itself
    note: From 100 to 1000 the sum rises only from about 5.2 to 7.5.
  reference_answer: They are close to a logarithm.
  difficulty: 1
- key: harmonic-numbers-apply-1
  concept: harmonic-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A series has 4 different stickers, all equally likely, with one in each pack. How many packs do you need
    on average to get all four? Give one decimal place.
  answer: 8.3
  tolerance: 0.05
  unit: packs
  reference_answer: $4 \cdot H_4 = 4 \cdot 2.083 = 8.33$. The last missing sticker alone takes 4 packs on average.
  difficulty: 2
- key: harmonic-numbers-connect-1
  concept: harmonic-numbers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A quiz app shows a random one of 10 questions each time. How many turns pass until all 10 have appeared?
  options:
  - text: Best 10, average about 29, worst no limit
    correct: true
  - text: Best 10, average about 15, worst 20
    note: Nothing guarantees an end after 20 turns, and the last few questions take long to come.
  - text: Best 1, average about 29, worst 100
    note: Ten different questions need at least 10 turns, and bad luck has no limit.
  reference_answer: The average is $10 \cdot H_{10} \approx 29.3$. Best, worst and average are three separate questions.
  difficulty: 3
- key: exact-step-counts-do-1
  concept: exact-step-counts
  kind: check
  dimension: application
  format: blanks
  prompt: Insertion sort with 5 different items, all orders equally likely. Count the swaps.
  text: 'Best case: {{0}}. Worst case: {{10}}. Average: {{5}}.'
  decoys:
  - '25'
  - '1'
  - '20'
  reference_answer: There are $\frac{5 \cdot 4}{2} = 10$ pairs. None, all, or on average half of them are the wrong
    way round.
  difficulty: 2
- key: exact-step-counts-do-2
  concept: exact-step-counts
  kind: check
  dimension: application
  format: sort
  prompt: Count the pairs that stand the wrong way round. How many swaps does insertion sort make?
  groups:
    1 swap:
    - 1 3 2 4
    - 2 1 3 4
    3 swaps:
    - 4 1 2 3
    - 2 3 4 1
    6 swaps:
    - 4 3 2 1
  reference_answer: In 4 1 2 3 the 4 is wrong with three others. In 2 3 4 1 the 1 is.
  difficulty: 2
- key: exact-step-counts-solve-3
  concept: exact-step-counts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This version sorts the list a. At the end, count should be the number of swaps. Find the wrong line and
    fix it.
  code: true
  lines:
  - count = 0
  - 'for i in range(1, len(a)):'
  - '    j = i'
  - '    while j > 0 and a[j-1] > a[j]:'
  - '        a[j-1], a[j] = a[j], a[j-1]'
  - '        count = 1'
  - '        j -= 1'
  wrong: 5
  fix: '        count += 1'
  decoys:
  - '        count += j'
  - '        count = i'
  reference_answer: The count has to go up by one for each swap, whatever i and j are.
  difficulty: 2
- key: harmonic-numbers-do-1
  concept: harmonic-numbers
  kind: check
  dimension: application
  format: blanks
  prompt: Rainfall on days in a random order, without ties. What is the chance that this day sets a new record?
  text: 'Day 1: {{1}}. Day 2: {{1/2}}. Day 4: {{1/4}}.'
  decoys:
  - '0'
  - 3/4
  - 2/3
  reference_answer: Day 4 is a record if it is the wettest of four days, and each of the four has the same chance.
  difficulty: 2
- key: harmonic-numbers-do-2
  concept: harmonic-numbers
  kind: check
  dimension: application
  format: order
  prompt: Put these in order for $n = 100$, from the smallest to the largest.
  items:
  - $H_{100}$
  - $\sqrt{100}$
  - $100 \cdot H_{100}$
  - $100^2$
  reference_answer: They are about 5.2, 10, 519 and 10,000.
  difficulty: 2
- key: harmonic-numbers-solve-3
  concept: harmonic-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A series has 4 stickers, with one at random in each pack. How long do you wait for each new one, on average?
    Find the wrong line and fix it.
  lines:
  - The first new sticker takes 1 pack.
  - The second takes $\frac{4}{3}$ packs.
  - The third takes 3 packs.
  - The fourth takes 4 packs.
  wrong: 2
  fix: The third takes 2 packs.
  decoys:
  - The third takes half a pack.
  - The third takes $\frac{3}{2}$ packs.
  reference_answer: Two kinds are still missing, so the chance is 2 in 4, and the wait is $\frac{4}{2} = 2$. The
    sum is $4 \cdot H_4$, about 8.3.
  difficulty: 2
---

## Kind, nasty and average {#exact-step-counts}
<!-- locator: Idea 1 -->
<!-- concept: exact-step-counts -->
<!-- level: beginner -->

You hold playing cards and put them in order. You take the cards from left to right. Each new card swaps places with its left neighbour until it is where it belongs.

Four cards, already in order? No swaps at all.

Four cards, exactly the wrong way round? The second card needs 1 swap, the third 2, the fourth 3. Together 6.

And on average? Try all 24 orders of four cards, and count. You get 3 swaps on average.

One method, three honest answers: **best**, **worst** and **average** case.

<!-- level: intermediate -->

The method is **insertion sort**:

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j-1] > a[j]:
            a[j-1], a[j] = a[j], a[j-1]
            j -= 1
```

Every swap repairs exactly one pair that stands the wrong way round. So the number of swaps *is* the number of such pairs. With $n$ different items there are $\frac{n(n-1)}{2}$ pairs.

- **Best**: no pair is wrong, 0 swaps.
- **Worst**: every pair is wrong, $\frac{n(n-1)}{2}$ swaps.
- **Average**: in a random order each pair is wrong with chance one half, so $\frac{n(n-1)}{4}$ swaps.

For $n = 1000$ that is 0, 499,500 and 249,750.

<!-- level: advanced -->

An average is only as good as the assumption behind it. Here all orders were equally likely. Real data is often nearly in order, such as a log with a few late entries. Then insertion sort is close to its best case, and some library sorts use it for short or nearly sorted pieces.

It also matters *what* you count. Comparisons, swaps and memory accesses give different numbers. In big O notation, the average and the worst case above are both $O(n^2)$, and the factor of 2 between them disappears. Big O tells you how the work grows. An exact count tells you how much there is. Neither gives seconds: for these you have to measure on a real machine.


## How often is a record broken? {#harmonic-numbers}
<!-- locator: Idea 2 -->
<!-- concept: harmonic-numbers -->
<!-- level: beginner -->

You start to write down the rainfall of each day. How often will you note "a new record"?

Day 1 is always a record. There is nothing to beat.

Day 2 beats day 1 with a chance of 1 in 2. Day 3 is the wettest of three with a chance of 1 in 3. Day 4: 1 in 4.

Add up the chances for four days: 1 + 1/2 + 1/3 + 1/4. That is about 2.1 records.

And in 100 days? Only about 5.2. Records become rare, but they never quite stop.

<!-- level: intermediate -->

The sum is a **harmonic number**:

$$H_n = 1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{n}$$

It is close to $\ln n + 0.577$, where $\ln$ is the natural logarithm.

- $H_{10} \approx 2.93$
- $H_{100} \approx 5.19$
- $H_{1000} \approx 7.49$

It also turns up when you **collect** things. A series has $n$ stickers, and each pack holds one at random. If $k$ kinds are still missing, a new one comes with chance $\frac{k}{n}$, so you wait $\frac{n}{k}$ packs on average. Together:

$$\frac{n}{n} + \frac{n}{n-1} + \dots + \frac{n}{1} = n \cdot H_n$$

For a die, with 6 faces, this gives $6 \cdot 2.45 = 14.7$ throws until you have seen every face.

<!-- level: advanced -->

Does $H_n$ stop growing? No. Group the terms: $\frac{1}{3} + \frac{1}{4}$ is more than $\frac{1}{2}$, the next four terms again make more than $\frac{1}{2}$, and so do the next eight. So the sum passes every limit, but each group is twice as long. To get past 10 you need 12,367 terms.

A computer that adds the terms with floating-point numbers sees the sum stand still at some point, because the terms become too small to change it. That is a fact about the machine and not about the sum.

The rainfall example assumes that all orders of the days are equally likely. If the climate changes, or there are seasons, this is false. More records than $H_n$ predicts can then be a sign that something is changing.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Art of Computer Programming](https://www-cs-faculty.stanford.edu/~knuth/taocp.html), the author's page. Exact counting runs through all the volumes.
- [Harmonic Number](https://mathworld.wolfram.com/HarmonicNumber.html), Wolfram MathWorld.
