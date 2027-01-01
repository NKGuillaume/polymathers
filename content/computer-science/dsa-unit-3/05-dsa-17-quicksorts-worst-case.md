---
slug: dsa-17-quicksorts-worst-case
title: Quicksort’s worst case
objectives:
- A sorter always picks the first key. Which input of distinct keys guarantees repeated extreme pivots if
  partition preserves order?
- Which trace signals a quadratic risk?
concepts:
- dsa-pivot-skew
exercises:
- key: trace
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Choose 1 from [1, 2, 3, 4]
  - Leave [2, 3, 4] on one side
  - Pay 3 + 2 + 1 comparisons in total
  reference_answer: Choose 1 from [1, 2, 3, 4] → Leave [2, 3, 4] on one side → Pay 3 + 2 + 1 comparisons in
    total
  difficulty: 2
- key: measure
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  format: numeric
  prompt: For 6 distinct sorted keys and a first pivot, how many comparisons if each partition compares all
    other keys once?
  answer: 15
  tolerance: 0
  reference_answer: Add 5, 4, 3, 2 and 1.
  difficulty: 2
- key: repair
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Random choices can still pick extremes repeatedly.
  difficulty: 2
  format: fix
  lines:
  - Quicksort pays for each partition
  - Random pivots reduce the chance of a long streak without eliminating it
  - Promise that random pivots can never be extreme
  wrong: 2
  fix: Describe the expected cost and keep a worst-case safeguard
  decoys:
  - Assume a sorted file always has balanced first pivots
  replies:
  - piece: Assume a sorted file always has balanced first pivots
    note: Random choices can still pick extremes repeatedly.
- key: decision
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: Which trace signals a quadratic risk?
  reference_answer: Losing only one item per level repeats almost all work.
  difficulty: 2
  format: blanks
  text: My decision is {{Sizes 100, 99, 98}}.
  decoys:
  - Sizes 100, 50, 25
  replies:
  - piece: Sizes 100, 50, 25
    note: Losing only one item per level repeats almost all work.
- key: new-case
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: A ranking of 9 entries splits around its exact median. How many entries in the larger outer group?
  reference_answer: The eight nonpivot entries split evenly.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: A sorter always picks the first key. Which input of distinct keys guarantees repeated extreme pivots
    if partition preserves order?
  reference_answer: Every first key is then the smallest.
  difficulty: 2
  format: choice
  options:
  - text: Median first
    note: Every first key is then the smallest.
  - text: Already ascending
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: An extreme pivot is removed from 20 distinct entries. Size of the remaining group?
  reference_answer: Only the pivot leaves.
  difficulty: 2
  format: numeric
  answer: 19
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: Which trace signals a quadratic risk?
  reference_answer: Losing only one item per level repeats almost all work.
  difficulty: 2
  format: choice
  options:
  - text: Sizes 100, 50, 25
    note: Losing only one item per level repeats almost all work.
  - text: Sizes 100, 99, 98
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: For 6 distinct sorted keys and a first pivot, how many comparisons if each partition compares all
    other keys once?
  reference_answer: Add 5, 4, 3, 2 and 1.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-pivot-skew
  kind: check
  dimension: application
  prompt: A partitioner scans all remaining smaller items for a descending list of six distinct dates with
    the first date as pivot. Total comparisons with pivots?
  reference_answer: The scans have lengths five through one.
  difficulty: 3
  format: numeric
  answer: 15
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-pivot-skew
  kind: end_check
  stage: recall
  dimension: recall
  prompt: An extreme pivot is removed from 20 distinct entries. Size of the remaining group?
  reference_answer: Only the pivot leaves.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{19}}
- key: reason
  concept: dsa-pivot-skew
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which trace signals a quadratic risk?
  reference_answer: Losing only one item per level repeats almost all work.
  difficulty: 3
  format: choice
  options:
  - text: Sizes 100, 50, 25
    note: Losing only one item per level repeats almost all work.
  - text: Sizes 100, 99, 98
    correct: true
- key: elsewhere
  concept: dsa-pivot-skew
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A partitioner scans all remaining smaller items for a descending list of six distinct dates with
    the first date as pivot. Total comparisons with pivots?
  reference_answer: The scans have lengths five through one.
  difficulty: 3
  format: numeric
  answer: 15
  tolerance: 0
- key: first
  concept: dsa-pivot-skew
  kind: end_check
  stage: apply
  dimension: application
  prompt: A sorter always picks the first key. Which input of distinct keys guarantees repeated extreme pivots
    if partition preserves order?
  reference_answer: Every first key is then the smallest.
  difficulty: 2
  format: choice
  options:
  - text: Median first
    note: Every first key is then the smallest.
  - text: Already ascending
    correct: true
- key: sequence
  concept: dsa-pivot-skew
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Choose 1 from [1, 2, 3, 4]
  - Leave [2, 3, 4] on one side
  - Pay 3 + 2 + 1 comparisons in total
  reference_answer: Choose 1 from [1, 2, 3, 4] → Leave [2, 3, 4] on one side → Pay 3 + 2 + 1 comparisons in
    total
  difficulty: 2
  stage: apply
---

## Quicksort’s worst case {#prediction}
<!-- locator: Quicksort’s worst case -->
<!-- concept: dsa-pivot-skew -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-pivot-skew -->
<!-- short -->

Quicksort pays for each partition. Splitting off only one key leaves nearly the same job, so the scan lengths form a triangle. Random pivots reduce the chance of a long streak without eliminating it.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-pivot-skew -->
<!-- short -->

**A sorter always picks the first key. Which input of distinct keys guarantees repeated extreme pivots if partition preserves order?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Describe the expected cost and keep a worst-case safeguard. Random choices can still pick extremes repeatedly.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Losing only one item per level repeats almost all work.

**Check your result.** A ranking of 9 entries splits around its exact median. How many entries in the larger outer group? 4. The eight nonpivot entries split evenly.

## Quicksort’s worst case {#read}
<!-- locator: Full text -->

**A sorter always picks the first key. Which input of distinct keys guarantees repeated extreme pivots if partition preserves order?** Every first key is then the smallest.

Quicksort pays for each partition. Splitting off only one key leaves nearly the same job, so the scan lengths form a triangle. Random pivots reduce the chance of a long streak without eliminating it.

1. Choose 1 from [1, 2, 3, 4]
2. Leave [2, 3, 4] on one side
3. Pay 3 + 2 + 1 comparisons in total

**For 6 distinct sorted keys and a first pivot, how many comparisons if each partition compares all other keys once?** Add 5, 4, 3, 2 and 1.

Describe the expected cost and keep a worst-case safeguard. Random choices can still pick extremes repeatedly.

**Which trace signals a quadratic risk?** Losing only one item per level repeats almost all work.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
