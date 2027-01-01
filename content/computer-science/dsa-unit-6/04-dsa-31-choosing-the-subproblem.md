---
slug: dsa-31-choosing-the-subproblem
title: Choosing the subproblem
objectives:
- Two drivers arrive at the same stop with different fuel. Can their possible next stops differ?
- When can the driver’s name be omitted?
concepts:
- dsa-state-choice
exercises:
- key: trace
  concept: dsa-state-choice
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Group trips by current stop
  - Compare two arrivals with different fuel
  - Split the key into stop and fuel
  reference_answer: Group trips by current stop → Compare two arrivals with different fuel → Split the key
    into stop and fuel
  difficulty: 2
- key: measure
  concept: dsa-state-choice
  kind: check
  dimension: application
  format: numeric
  prompt: There are 5 locations and 4 possible fuel levels. How many distinct location and fuel pairs?
  answer: 20
  tolerance: 0
  reference_answer: Each location admits four fuel states.
  difficulty: 2
- key: repair
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: The next ride can have a different price.
  difficulty: 2
  format: fix
  lines:
  - A subproblem state must include everything that changes legal future choices or their value
  - Remember only the stop even when a coupon changes fares
  - If their best futures differ, the key is incomplete
  wrong: 1
  fix: Include whether the coupon remains
  decoys:
  - Group states by stop regardless of the available discounts
  replies:
  - piece: Group states by stop regardless of the available discounts
    note: The next ride can have a different price.
- key: decision
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: When can the driver’s name be omitted?
  reference_answer: Relevance is determined by future decisions.
  difficulty: 2
  format: blanks
  text: My decision is {{When it never changes cost or legal moves}}.
  decoys:
  - When names are long
  replies:
  - piece: When names are long
    note: Relevance is determined by future decisions.
- key: new-case
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: A packing table tracks 6 possible item indices and remaining capacity from 0 through 5. How many
    cells?
  reference_answer: Six indices times six capacities.
  difficulty: 2
  format: numeric
  answer: 36
  tolerance: 0
- key: another-trace
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: Two drivers arrive at the same stop with different fuel. Can their possible next stops differ?
  reference_answer: Only one might have enough fuel for the next road.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    note: Only one might have enough fuel for the next road.
  - text: 'Yes'
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: A state stores a city and a yes or no flag. How many states for eight cities?
  reference_answer: Each city has two variants.
  difficulty: 2
  format: numeric
  answer: 16
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: When can the driver’s name be omitted?
  reference_answer: Relevance is determined by future decisions.
  difficulty: 2
  format: choice
  options:
  - text: When it never changes cost or legal moves
    correct: true
  - text: When names are long
    note: Relevance is determined by future decisions.
  case_of: repair
- key: another-decision
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: There are 5 locations and 4 possible fuel levels. How many distinct location and fuel pairs?
  reference_answer: Each location admits four fuel states.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-state-choice
  kind: check
  dimension: application
  prompt: A trip planner has four stops, three possible fuel levels and two ticket states. All combinations
    matter. How many separate state entries can it need?
  reference_answer: Multiply the independent possibilities.
  difficulty: 3
  format: numeric
  answer: 24
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-state-choice
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A state stores a city and a yes or no flag. How many states for eight cities?
  reference_answer: Each city has two variants.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{16}}
- key: reason
  concept: dsa-state-choice
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: When can the driver’s name be omitted?
  reference_answer: Relevance is determined by future decisions.
  difficulty: 3
  format: choice
  options:
  - text: When it never changes cost or legal moves
    correct: true
  - text: When names are long
    note: Relevance is determined by future decisions.
- key: elsewhere
  concept: dsa-state-choice
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A trip planner has four stops, three possible fuel levels and two ticket states. All combinations
    matter. How many separate state entries can it need?
  reference_answer: Multiply the independent possibilities.
  difficulty: 3
  format: numeric
  answer: 24
  tolerance: 0
- key: first
  concept: dsa-state-choice
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two drivers arrive at the same stop with different fuel. Can their possible next stops differ?
  reference_answer: Only one might have enough fuel for the next road.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    note: Only one might have enough fuel for the next road.
  - text: 'Yes'
    correct: true
- key: sequence
  concept: dsa-state-choice
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Group trips by current stop
  - Compare two arrivals with different fuel
  - Split the key into stop and fuel
  reference_answer: Group trips by current stop → Compare two arrivals with different fuel → Split the key
    into stop and fuel
  difficulty: 2
  stage: apply
---

## Choosing the subproblem {#prediction}
<!-- locator: Choosing the subproblem -->
<!-- concept: dsa-state-choice -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-state-choice -->
<!-- short -->

A subproblem state must include everything that changes legal future choices or their value. Test a proposed key by finding two histories it merges. If their best futures differ, the key is incomplete.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-state-choice -->
<!-- short -->

**Two drivers arrive at the same stop with different fuel. Can their possible next stops differ?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Include whether the coupon remains. The next ride can have a different price.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Relevance is determined by future decisions.

**Check your result.** A packing table tracks 6 possible item indices and remaining capacity from 0 through 5. How many cells? 36. Six indices times six capacities.

## Choosing the subproblem {#read}
<!-- locator: Full text -->

**Two drivers arrive at the same stop with different fuel. Can their possible next stops differ?** Only one might have enough fuel for the next road.

A subproblem state must include everything that changes legal future choices or their value. Test a proposed key by finding two histories it merges. If their best futures differ, the key is incomplete.

1. Group trips by current stop
2. Compare two arrivals with different fuel
3. Split the key into stop and fuel

**There are 5 locations and 4 possible fuel levels. How many distinct location and fuel pairs?** Each location admits four fuel states.

Include whether the coupon remains. The next ride can have a different price.

**When can the driver’s name be omitted?** Relevance is determined by future decisions.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
