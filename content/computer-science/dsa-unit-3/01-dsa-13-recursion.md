---
slug: dsa-13-recursion
title: Recursion
objectives:
- A delivery contains nested boxes. Which call should stop immediately?
- A recursive list sum returns what for no items?
concepts:
- dsa-recursive-progress
exercises:
- key: trace
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Ask for sum through 2.
  items:
  - Ask for sum through 2
  - Reduce through 1 to base sum 0
  - Unwind to 1 then 3
  reference_answer: Ask for sum through 2 → Reduce through 1 to base sum 0 → Unwind to 1 then 3
  difficulty: 2
- key: measure
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  format: numeric
  prompt: A function calls itself on n minus one until zero. Counting zero, how many calls start from
    4?
  answer: 5
  tolerance: 0
  reference_answer: The arguments are 4, 3, 2, 1 and 0.
  difficulty: 2
- key: repair
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: A base case does nothing if you never approach it.
  difficulty: 2
  format: fix
  lines:
  - Recursion solves a smaller instance and combines its answer with the current step
  - Recur on the original input again
  - Each pending call needs space
  wrong: 1
  fix: Pass the remaining input without its first item
  decoys:
  - Make the base case depend on a value that never changes
  replies:
  - piece: Make the base case depend on a value that never changes
    note: A base case does nothing if you never approach it. A fixed flag that starts false can stay false
      forever. Track a quantity that approaches the base case.
- key: decision
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: A recursive list sum returns what for no items?
  reference_answer: Adding zero preserves the accumulated sum.
  difficulty: 2
  format: blanks
  text: My decision is {{0}}.
  decoys:
  - '1'
  replies:
  - piece: '1'
    note: Adding zero preserves the accumulated sum.
- key: new-case
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: A countdown halves 16 using integer division until it reaches 1. How many reductions?
  reference_answer: The path is 16, 8, 4, 2, 1.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: A delivery contains nested boxes. Which call should stop immediately?
  reference_answer: An empty box has no remaining work.
  difficulty: 2
  format: choice
  options:
  - text: A box with smaller boxes inside
    note: An empty box has no remaining work.
  - text: An empty box
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: Starting at 9, subtract three on each recursive call. Count calls including the zero case.
  reference_answer: The arguments are 9, 6, 3 and 0.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-recursive-progress
  prompt: A function replaces 16 by half its value until reaching 1. Including the initial and base calls,
    how many calls occur?
  answer: 5
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Visit 16, 8, 4, 2 and 1.
- key: another-decision
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: A function calls itself on n minus one until zero. Counting zero, how many calls start from
    4?
  reference_answer: The arguments are 4, 3, 2, 1 and 0.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: A nesting doll opens two smaller dolls at each non-leaf. Starting with one outer doll, two branching
    levels lead to sealed leaves. Count all visited dolls.
  reference_answer: One plus two plus four visits.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-recursive-progress
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Starting at 9, subtract three on each recursive call. Count calls including the zero case.
  reference_answer: The arguments are 9, 6, 3 and 0.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{4}}
- key: reason
  concept: dsa-recursive-progress
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A recursive list sum returns what for no items?
  reference_answer: Adding zero preserves the accumulated sum.
  difficulty: 3
  format: choice
  options:
  - text: '0'
    correct: true
  - text: '1'
    note: Adding zero preserves the accumulated sum.
- key: elsewhere
  concept: dsa-recursive-progress
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A nesting doll opens two smaller dolls at each non-leaf. Starting with one outer doll, two branching
    levels lead to sealed leaves. Count all visited dolls.
  reference_answer: One plus two plus four visits.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
- key: first
  concept: dsa-recursive-progress
  kind: end_check
  stage: apply
  dimension: application
  prompt: A delivery contains nested boxes. Which call should stop immediately?
  reference_answer: An empty box has no remaining work.
  difficulty: 2
  format: choice
  options:
  - text: A box with smaller boxes inside
    note: An empty box has no remaining work.
  - text: An empty box
    correct: true
- key: sequence
  concept: dsa-recursive-progress
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Ask for sum through 2
  - Reduce through 1 to base sum 0
  - Unwind to 1 then 3
  reference_answer: Ask for sum through 2 → Reduce through 1 to base sum 0 → Unwind to 1 then 3
  difficulty: 2
  stage: apply
---

## Recursion {#prediction}
<!-- locator: Recursion -->
<!-- concept: dsa-recursive-progress -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-recursive-progress -->
<!-- short -->

Recursion solves a smaller instance and combines its answer with the current step. Specify a base case and a measure that decreases on every call. Each pending call needs space.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-recursive-progress -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Pass the remaining input without its first item. A base case does nothing if you never approach it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Would subtracting two always reach zero from a positive start?

## Recursion {#read}
<!-- locator: Full text -->

**A delivery contains nested boxes. Which call should stop immediately?** An empty box has no remaining work.

Recursion solves a smaller instance and combines its answer with the current step. Specify a base case and a measure that decreases on every call. Each pending call needs space.

1. Ask for sum through 2
2. Reduce through 1 to base sum 0
3. Unwind to 1 then 3

**A function calls itself on n minus one until zero. Counting zero, how many calls start from 4?** The arguments are 4, 3, 2, 1 and 0.

Pass the remaining input without its first item. A base case does nothing if you never approach it.

**A recursive list sum returns what for no items?** Adding zero preserves the accumulated sum.

### Compare the outcomes
Sum the integers from one to two. Follow the pending additions back out.

1. Call 2 → Keep 2 → Ask for 1
2. Call 1 → Keep 1 → Ask for 0
3. Base 0 → Return 0 → 1 then 3

**Watch for this mistake.** A fixed flag that starts false can stay false forever. Track a quantity that approaches the base case.

**Think back.** Would subtracting two always reach zero from a positive start?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
