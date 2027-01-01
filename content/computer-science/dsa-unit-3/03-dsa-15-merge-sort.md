---
slug: dsa-15-merge-sort
title: Merge sort
objectives:
- Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?
- Which equal item should win to preserve original order across adjacent runs?
concepts:
- merge-sort
exercises:
- key: trace
  concept: merge-sort
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Compare [2, 9] and [4, 6]
  - Take 2 then 4 then 6
  - Copy the remaining 9
  reference_answer: Compare [2, 9] and [4, 6] → Take 2 then 4 then 6 → Copy the remaining 9
  difficulty: 2
- key: measure
  concept: merge-sort
  kind: check
  dimension: application
  format: numeric
  prompt: How many pairwise merge rounds turn 16 one-item runs into one run?
  answer: 4
  tolerance: 0
  reference_answer: The counts fall to 8, 4, 2 and 1.
  difficulty: 2
- key: repair
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: The other front is still waiting.
  difficulty: 2
  format: fix
  lines:
  - Advance both inputs after emitting the smaller front
  - Split to lists of length one, then repeatedly merge sorted runs
  - Each level processes all items, giving O(n log n) work
  wrong: 0
  fix: Advance only the input that supplied the value
  decoys:
  - Skip the larger front whenever the two fronts differ
  replies:
  - piece: Skip the larger front whenever the two fronts differ
    note: The other front is still waiting.
- key: decision
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Which equal item should win to preserve original order across adjacent runs?
  reference_answer: The left run was earlier in the original list.
  difficulty: 2
  format: blanks
  text: My decision is {{The one from the left run}}.
  decoys:
  - The one from the right run
  replies:
  - piece: The one from the right run
    note: The left run was earlier in the original list.
- key: new-case
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Sorted scores [1, 6, 8] and [3, 7] merge. Which number appears fourth?
  reference_answer: The result starts 1, 3, 6, 7.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?
  reference_answer: Neither list can hide anything smaller than its own front.
  difficulty: 2
  format: choice
  options:
  - text: '7'
    note: Neither list can hide anything smaller than its own front.
  - text: '4'
    correct: true
  case_of: trace
- key: another-measure
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Merge [3, 8] and [1, 7]. Which value enters last?
  reference_answer: Eight exceeds every other front.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Which equal item should win to preserve original order across adjacent runs?
  reference_answer: The left run was earlier in the original list.
  difficulty: 2
  format: choice
  options:
  - text: The one from the right run
    note: The left run was earlier in the original list.
  - text: The one from the left run
    correct: true
  case_of: repair
- key: another-decision
  concept: merge-sort
  kind: check
  dimension: application
  prompt: How many pairwise merge rounds turn 16 one-item runs into one run?
  reference_answer: The counts fall to 8, 4, 2 and 1.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: merge-sort
  kind: check
  dimension: application
  prompt: Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?
  reference_answer: Neither list can hide anything smaller than its own front.
  difficulty: 2
  format: choice
  options:
  - text: '7'
    note: Neither list can hide anything smaller than its own front.
  - text: '4'
    correct: true
  case_of: new-case
- key: count
  concept: merge-sort
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Merge [3, 8] and [1, 7]. Which value enters last?
  reference_answer: Eight exceeds every other front.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{8}}
- key: reason
  concept: merge-sort
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which equal item should win to preserve original order across adjacent runs?
  reference_answer: The left run was earlier in the original list.
  difficulty: 3
  format: choice
  options:
  - text: The one from the right run
    note: The left run was earlier in the original list.
  - text: The one from the left run
    correct: true
- key: elsewhere
  concept: merge-sort
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Sorted scores [1, 6, 8] and [3, 7] merge. Which number appears fourth?
  reference_answer: The result starts 1, 3, 6, 7.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
- key: first
  concept: merge-sort
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?
  reference_answer: Neither list can hide anything smaller than its own front.
  difficulty: 2
  format: choice
  options:
  - text: '7'
    note: Neither list can hide anything smaller than its own front.
  - text: '4'
    correct: true
- key: sequence
  concept: merge-sort
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Compare [2, 9] and [4, 6]
  - Take 2 then 4 then 6
  - Copy the remaining 9
  reference_answer: Compare [2, 9] and [4, 6] → Take 2 then 4 then 6 → Copy the remaining 9
  difficulty: 2
  stage: apply
---

## Merge sort {#prediction}
<!-- locator: Merge sort -->
<!-- concept: merge-sort -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: merge-sort -->
<!-- short -->

Split to lists of length one, then repeatedly merge sorted runs. Read the smaller front and advance just that run. Each level processes all items, giving O(n log n) work.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: merge-sort -->
<!-- short -->

**Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Advance only the input that supplied the value. The other front is still waiting.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The left run was earlier in the original list.

**Check your result.** Sorted scores [1, 6, 8] and [3, 7] merge. Which number appears fourth? 7. The result starts 1, 3, 6, 7.

## Merge sort {#read}
<!-- locator: Full text -->

**Two sorted pickup lists start with 4 and 7. Which value belongs first in their merged list?** Neither list can hide anything smaller than its own front.

Split to lists of length one, then repeatedly merge sorted runs. Read the smaller front and advance just that run. Each level processes all items, giving O(n log n) work.

1. Compare [2, 9] and [4, 6]
2. Take 2 then 4 then 6
3. Copy the remaining 9

**How many pairwise merge rounds turn 16 one-item runs into one run?** The counts fall to 8, 4, 2 and 1.

Advance only the input that supplied the value. The other front is still waiting.

**Which equal item should win to preserve original order across adjacent runs?** The left run was earlier in the original list.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
