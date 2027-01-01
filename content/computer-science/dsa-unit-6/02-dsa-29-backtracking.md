---
slug: dsa-29-backtracking
title: Backtracking
objectives:
- A partial route already breaks a hard capacity limit and later stops only add cargo. Can finishing it repair
  the overload?
- After a failed guess what should a sibling branch inherit?
concepts:
- backtracking-search
exercises:
- key: trace
  concept: backtracking-search
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Reserve seat A for Jo
  - Discover Pat can only use A
  - Undo Jo’s booking and try seat B
  reference_answer: Reserve seat A for Jo → Discover Pat can only use A → Undo Jo’s booking and try seat B
  difficulty: 2
- key: measure
  concept: backtracking-search
  kind: check
  dimension: application
  format: numeric
  prompt: Four distinct people line up. How many complete orders start with Jo?
  answer: 6
  tolerance: 0
  reference_answer: The other three can be permuted six ways.
  difficulty: 2
- key: repair
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A cheap remaining segment may still rescue a branch.
  difficulty: 2
  format: fix
  lines:
  - Backtracking grows a partial solution, explores a choice and undoes it before trying a sibling
  - An undo must restore every changed constraint
  - Prune any route that merely looks expensive
  wrong: 2
  fix: Prune when even its best possible finish cannot beat the best known cost
  decoys:
  - Drop branches with high cost even when later credits are possible
  replies:
  - piece: Drop branches with high cost even when later credits are possible
    note: A cheap remaining segment may still rescue a branch.
- key: decision
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: After a failed guess what should a sibling branch inherit?
  reference_answer: Otherwise good alternatives can be silently excluded.
  difficulty: 2
  format: blanks
  text: My decision is {{The state before that guess}}.
  decoys:
  - All tentative reservations
  replies:
  - piece: All tentative reservations
    note: Otherwise good alternatives can be silently excluded.
- key: new-case
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: Five distinct books can fill two ordered slots without reuse. How many branches reach length two?
  reference_answer: Five choices leave four second choices.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
- key: another-trace
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: A partial route already breaks a hard capacity limit and later stops only add cargo. Can finishing
    it repair the overload?
  reference_answer: The load can only increase.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: The load can only increase.
  case_of: trace
- key: another-measure
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: A puzzle has three choices at each of two levels and no pruning. How many leaves?
  reference_answer: Every first choice has three continuations.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: After a failed guess what should a sibling branch inherit?
  reference_answer: Otherwise good alternatives can be silently excluded.
  difficulty: 2
  format: choice
  options:
  - text: All tentative reservations
    note: Otherwise good alternatives can be silently excluded.
  - text: The state before that guess
    correct: true
  case_of: repair
- key: another-decision
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: Four distinct people line up. How many complete orders start with Jo?
  reference_answer: The other three can be permuted six ways.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: backtracking-search
  kind: check
  dimension: application
  prompt: A puzzle places one of three distinct symbols in each of two spaces without repetition. How many
    complete assignments should a correct undo step allow?
  reference_answer: Each of three first choices leaves two second choices.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
  case_of: new-case
- key: count
  concept: backtracking-search
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A puzzle has three choices at each of two levels and no pruning. How many leaves?
  reference_answer: Every first choice has three continuations.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{9}}
- key: reason
  concept: backtracking-search
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: After a failed guess what should a sibling branch inherit?
  reference_answer: Otherwise good alternatives can be silently excluded.
  difficulty: 3
  format: choice
  options:
  - text: All tentative reservations
    note: Otherwise good alternatives can be silently excluded.
  - text: The state before that guess
    correct: true
- key: elsewhere
  concept: backtracking-search
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A puzzle places one of three distinct symbols in each of two spaces without repetition. How many
    complete assignments should a correct undo step allow?
  reference_answer: Each of three first choices leaves two second choices.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: backtracking-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A partial route already breaks a hard capacity limit and later stops only add cargo. Can finishing
    it repair the overload?
  reference_answer: The load can only increase.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: The load can only increase.
- key: sequence
  concept: backtracking-search
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Reserve seat A for Jo
  - Discover Pat can only use A
  - Undo Jo’s booking and try seat B
  reference_answer: Reserve seat A for Jo → Discover Pat can only use A → Undo Jo’s booking and try seat B
  difficulty: 2
  stage: apply
---

## Backtracking {#prediction}
<!-- locator: Backtracking -->
<!-- concept: backtracking-search -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: backtracking-search -->
<!-- short -->

Backtracking grows a partial solution, explores a choice and undoes it before trying a sibling. Prune only when no extension could work. An undo must restore every changed constraint.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: backtracking-search -->
<!-- short -->

**A partial route already breaks a hard capacity limit and later stops only add cargo. Can finishing it repair the overload?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Prune when even its best possible finish cannot beat the best known cost. A cheap remaining segment may still rescue a branch.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Otherwise good alternatives can be silently excluded.

**Check your result.** Five distinct books can fill two ordered slots without reuse. How many branches reach length two? 20. Five choices leave four second choices.

## Backtracking {#read}
<!-- locator: Full text -->

**A partial route already breaks a hard capacity limit and later stops only add cargo. Can finishing it repair the overload?** The load can only increase.

Backtracking grows a partial solution, explores a choice and undoes it before trying a sibling. Prune only when no extension could work. An undo must restore every changed constraint.

1. Reserve seat A for Jo
2. Discover Pat can only use A
3. Undo Jo’s booking and try seat B

**Four distinct people line up. How many complete orders start with Jo?** The other three can be permuted six ways.

Prune when even its best possible finish cannot beat the best known cost. A cheap remaining segment may still rescue a branch.

**After a failed guess what should a sibling branch inherit?** Otherwise good alternatives can be silently excluded.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
