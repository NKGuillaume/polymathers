---
slug: dsa-21-heaps-and-priority-queues
title: Heaps and priority queues
objectives:
- A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?
- Which operation needs no rearrangement?
concepts:
- heaps
exercises:
- key: trace
  concept: heaps
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Remove 2 from [2, 4, 6, 9]
  - Move 9 to the root
  - Swap with 4 to obtain [4, 9, 6]
  reference_answer: Remove 2 from [2, 4, 6, 9] → Move 9 to the root → Swap with 4 to obtain [4, 9, 6]
  difficulty: 2
- key: measure
  concept: heaps
  kind: check
  dimension: application
  format: numeric
  prompt: A min-heap contains 7, 3, 5 and 8. Remove the root and insert 4. What is the minimum?
  answer: 4
  tolerance: 0
  reference_answer: Three left and four beats five.
  difficulty: 2
- key: repair
  concept: heaps
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: The heap rule relates a parent to children only.
  difficulty: 2
  format: fix
  lines:
  - Assume siblings are always sorted
  - A binary heap fills levels from left to right
  - Remove the root by moving the last item there and sifting it down toward the smaller child
  wrong: 0
  fix: Compare both children before choosing a swap
  decoys:
  - Read the array in storage order to get a sorted sequence
  replies:
  - piece: Read the array in storage order to get a sorted sequence
    note: The heap rule relates a parent to children only.
- key: decision
  concept: heaps
  kind: check
  dimension: application
  prompt: Which operation needs no rearrangement?
  reference_answer: Looking leaves the heap unchanged.
  difficulty: 2
  format: blanks
  text: My decision is {{Inspect minimum}}.
  decoys:
  - Remove minimum in general
  replies:
  - piece: Remove minimum in general
    note: Looking leaves the heap unchanged.
- key: new-case
  concept: heaps
  kind: check
  dimension: application
  prompt: A min-heap of jobs receives priorities 12, 4, 7 and 2. What is the second extracted priority?
  reference_answer: Two is first, then four.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: heaps
  kind: check
  dimension: application
  prompt: A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?
  reference_answer: The root must beat every descendant.
  difficulty: 2
  format: choice
  options:
  - text: Smallest deadline
    correct: true
  - text: Latest deadline
    note: The root must beat every descendant.
  case_of: trace
- key: another-measure
  concept: heaps
  kind: check
  dimension: application
  prompt: Insert priority 1 into a min-heap rooted at 6. New minimum?
  reference_answer: One rises to the top.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: heaps
  kind: check
  dimension: application
  prompt: Which operation needs no rearrangement?
  reference_answer: Looking leaves the heap unchanged.
  difficulty: 2
  format: choice
  options:
  - text: Inspect minimum
    correct: true
  - text: Remove minimum in general
    note: Looking leaves the heap unchanged.
  case_of: repair
- key: another-decision
  concept: heaps
  kind: check
  dimension: application
  prompt: A min-heap contains 7, 3, 5 and 8. Remove the root and insert 4. What is the minimum?
  reference_answer: Three left and four beats five.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: heaps
  kind: check
  dimension: application
  prompt: A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?
  reference_answer: The root must beat every descendant.
  difficulty: 2
  format: choice
  options:
  - text: Smallest deadline
    correct: true
  - text: Latest deadline
    note: The root must beat every descendant.
  case_of: new-case
- key: count
  concept: heaps
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Insert priority 1 into a min-heap rooted at 6. New minimum?
  reference_answer: One rises to the top.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: heaps
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which operation needs no rearrangement?
  reference_answer: Looking leaves the heap unchanged.
  difficulty: 3
  format: choice
  options:
  - text: Inspect minimum
    correct: true
  - text: Remove minimum in general
    note: Looking leaves the heap unchanged.
- key: elsewhere
  concept: heaps
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A min-heap of jobs receives priorities 12, 4, 7 and 2. What is the second extracted priority?
  reference_answer: Two is first, then four.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
- key: first
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  prompt: A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?
  reference_answer: The root must beat every descendant.
  difficulty: 2
  format: choice
  options:
  - text: Smallest deadline
    correct: true
  - text: Latest deadline
    note: The root must beat every descendant.
- key: sequence
  concept: heaps
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Remove 2 from [2, 4, 6, 9]
  - Move 9 to the root
  - Swap with 4 to obtain [4, 9, 6]
  reference_answer: Remove 2 from [2, 4, 6, 9] → Move 9 to the root → Swap with 4 to obtain [4, 9, 6]
  difficulty: 2
  stage: apply
---

## Heaps and priority queues {#prediction}
<!-- locator: Heaps and priority queues -->
<!-- concept: heaps -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: heaps -->
<!-- short -->

A binary heap fills levels from left to right. In a min-heap each parent is at most its children. Remove the root by moving the last item there and sifting it down toward the smaller child.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: heaps -->
<!-- short -->

**A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Compare both children before choosing a swap. The heap rule relates a parent to children only.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Looking leaves the heap unchanged.

**Check your result.** A min-heap of jobs receives priorities 12, 4, 7 and 2. What is the second extracted priority? 4. Two is first, then four.

## Heaps and priority queues {#read}
<!-- locator: Full text -->

**A dispatcher repeatedly takes the earliest deadline. Which value belongs at a min-heap root?** The root must beat every descendant.

A binary heap fills levels from left to right. In a min-heap each parent is at most its children. Remove the root by moving the last item there and sifting it down toward the smaller child.

1. Remove 2 from [2, 4, 6, 9]
2. Move 9 to the root
3. Swap with 4 to obtain [4, 9, 6]

**A min-heap contains 7, 3, 5 and 8. Remove the root and insert 4. What is the minimum?** Three left and four beats five.

Compare both children before choosing a swap. The heap rule relates a parent to children only.

**Which operation needs no rearrangement?** Looking leaves the heap unchanged.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
