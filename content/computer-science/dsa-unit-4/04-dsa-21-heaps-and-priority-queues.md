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
  prompt: Order the steps to trace this case. Remove 2 from [2, 4, 6, 9].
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: The heap rule relates a parent to children only. The valid result has 9 before 6. Siblings need
      no ordering relative to each other.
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
  kind: check
  case_of: repair
  format: numeric
  concept: heaps
  prompt: A min-heap root has just been replaced by 15. Its children are 11 and 8. Which value must move
    to the root?
  answer: 8
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Only 8 can sit above both remaining values.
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
  prompt: A min-heap contains priorities 4, 8, 10, 12. Remove the minimum, then insert 6. Which priority
    leaves next?
  reference_answer: After removing four, six is the smallest.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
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
  prompt: A min-heap contains priorities 4, 8, 10, 12. Remove the minimum, then insert 6. Which priority
    leaves next?
  reference_answer: After removing four, six is the smallest.
  difficulty: 3
  format: numeric
  answer: 6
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
  prompt: Put the reasoning in order, starting with the given data.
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: heaps -->
<!-- short -->

A binary heap fills levels from left to right. In a min-heap each parent is at most its children. Remove the root by moving the last item there and sifting it down toward the smaller child.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: heaps -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Compare both children before choosing a swap. The heap rule relates a parent to children only.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Can you identify the largest leaf by position alone?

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

### Compare the outcomes
Remove the minimum from heap [2, 4, 6, 9]. Which child should replace 9?

1. Pop 2 → Move 9 up → 9, 4, 6
2. Choose 6 → 6, 4, 9 → 4 below 6
3. Choose 4 → 4, 9, 6 → Heap restored

**Watch for this mistake.** The valid result has 9 before 6. Siblings need no ordering relative to each other.

**Think back.** Can you identify the largest leaf by position alone?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
