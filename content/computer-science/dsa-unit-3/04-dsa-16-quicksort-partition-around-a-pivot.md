---
slug: dsa-16-quicksort-partition-around-a-pivot
title: 'Quicksort: partition around a pivot'
objectives:
- A pivot separates low and high prices. Are the two sides necessarily sorted?
- What must hold for every item to the right of the equal block?
concepts:
- dsa-pivot-partition
exercises:
- key: trace
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Pick 5 from [8, 5, 3, 5]
  - Group [3], [5, 5] and [8]
  - Join the groups to get [3, 5, 5, 8]
  reference_answer: Pick 5 from [8, 5, 3, 5] → Group [3], [5, 5] and [8] → Join the groups to get [3, 5, 5,
    8]
  difficulty: 2
- key: measure
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  format: numeric
  prompt: Pivot 4 splits [7, 4, 2, 4, 1, 9]. How many values still need recursive sorting across the two outer
    groups?
  answer: 4
  tolerance: 0
  reference_answer: Two below and two above remain.
  difficulty: 2
- key: repair
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: On all-equal input the original problem could repeat unchanged.
  difficulty: 2
  format: fix
  lines:
  - Use three groups for less than, equal to and greater than a chosen pivot
  - Put every equal key into the recursive left group including the pivot
  - The equal group is already finished, even when many prices repeat
  wrong: 1
  fix: Set equal values aside together
  decoys:
  - Repartition the whole equal group even when all keys match
  replies:
  - piece: Repartition the whole equal group even when all keys match
    note: On all-equal input the original problem could repeat unchanged.
- key: decision
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: What must hold for every item to the right of the equal block?
  reference_answer: Internal order is still unknown.
  difficulty: 2
  format: blanks
  text: My decision is {{It exceeds the pivot}}.
  decoys:
  - It exceeds its neighbor
  replies:
  - piece: It exceeds its neighbor
    note: Internal order is still unknown.
- key: new-case
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: Scores [6, 1, 6, 3, 9] use pivot 6. At what zero-based index does the equal block start?
  reference_answer: Two values are smaller.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: A pivot separates low and high prices. Are the two sides necessarily sorted?
  reference_answer: Partitioning promises only how values compare to the pivot.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Partitioning promises only how values compare to the pivot.
  case_of: trace
- key: another-measure
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: With pivot 7 and values 4, 7, 8, 7, 3, how many equal keys are finished immediately?
  reference_answer: Both sevens stay in the middle.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: What must hold for every item to the right of the equal block?
  reference_answer: Internal order is still unknown.
  difficulty: 2
  format: choice
  options:
  - text: It exceeds its neighbor
    note: Internal order is still unknown.
  - text: It exceeds the pivot
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: Pivot 4 splits [7, 4, 2, 4, 1, 9]. How many values still need recursive sorting across the two outer
    groups?
  reference_answer: Two below and two above remain.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-pivot-partition
  kind: check
  dimension: application
  prompt: A pivot separates low and high prices. Are the two sides necessarily sorted?
  reference_answer: Partitioning promises only how values compare to the pivot.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Partitioning promises only how values compare to the pivot.
  case_of: new-case
- key: count
  concept: dsa-pivot-partition
  kind: end_check
  stage: recall
  dimension: recall
  prompt: With pivot 7 and values 4, 7, 8, 7, 3, how many equal keys are finished immediately?
  reference_answer: Both sevens stay in the middle.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: dsa-pivot-partition
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What must hold for every item to the right of the equal block?
  reference_answer: Internal order is still unknown.
  difficulty: 3
  format: choice
  options:
  - text: It exceeds its neighbor
    note: Internal order is still unknown.
  - text: It exceeds the pivot
    correct: true
- key: elsewhere
  concept: dsa-pivot-partition
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Scores [6, 1, 6, 3, 9] use pivot 6. At what zero-based index does the equal block start?
  reference_answer: Two values are smaller.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: dsa-pivot-partition
  kind: end_check
  stage: apply
  dimension: application
  prompt: A pivot separates low and high prices. Are the two sides necessarily sorted?
  reference_answer: Partitioning promises only how values compare to the pivot.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Partitioning promises only how values compare to the pivot.
- key: sequence
  concept: dsa-pivot-partition
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Pick 5 from [8, 5, 3, 5]
  - Group [3], [5, 5] and [8]
  - Join the groups to get [3, 5, 5, 8]
  reference_answer: Pick 5 from [8, 5, 3, 5] → Group [3], [5, 5] and [8] → Join the groups to get [3, 5, 5,
    8]
  difficulty: 2
  stage: apply
---

## Quicksort: partition around a pivot {#prediction}
<!-- locator: Quicksort: partition around a pivot -->
<!-- concept: dsa-pivot-partition -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-pivot-partition -->
<!-- short -->

Use three groups for less than, equal to and greater than a chosen pivot. Sort the outer groups recursively. The equal group is already finished, even when many prices repeat.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-pivot-partition -->
<!-- short -->

**A pivot separates low and high prices. Are the two sides necessarily sorted?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Set equal values aside together. On all-equal input the original problem could repeat unchanged.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Internal order is still unknown.

**Check your result.** Scores [6, 1, 6, 3, 9] use pivot 6. At what zero-based index does the equal block start? 2. Two values are smaller.

## Quicksort: partition around a pivot {#read}
<!-- locator: Full text -->

**A pivot separates low and high prices. Are the two sides necessarily sorted?** Partitioning promises only how values compare to the pivot.

Use three groups for less than, equal to and greater than a chosen pivot. Sort the outer groups recursively. The equal group is already finished, even when many prices repeat.

1. Pick 5 from [8, 5, 3, 5]
2. Group [3], [5, 5] and [8]
3. Join the groups to get [3, 5, 5, 8]

**Pivot 4 splits [7, 4, 2, 4, 1, 9]. How many values still need recursive sorting across the two outer groups?** Two below and two above remain.

Set equal values aside together. On all-equal input the original problem could repeat unchanged.

**What must hold for every item to the right of the equal block?** Internal order is still unknown.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
