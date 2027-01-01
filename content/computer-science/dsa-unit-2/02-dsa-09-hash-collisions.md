---
slug: dsa-09-hash-collisions
title: Hash collisions
objectives:
- IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?
- Every ID ends in zero. What reduces clustering with ten buckets?
concepts:
- hash-collisions
exercises:
- key: trace
  concept: hash-collisions
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Try occupied slot 7 of 8
  - Wrap to occupied slot 0
  - Store in free slot 1
  reference_answer: Try occupied slot 7 of 8 → Wrap to occupied slot 0 → Store in free slot 1
  difficulty: 2
- key: measure
  concept: hash-collisions
  kind: check
  dimension: application
  format: numeric
  prompt: A chain contains keys 8, 18 and 28 in that order. How many key comparisons find 28?
  answer: 3
  tolerance: 0
  reference_answer: The matching key is third.
  difficulty: 2
- key: repair
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Losing one record makes a legitimate lookup fail.
  difficulty: 2
  format: fix
  lines:
  - Overwrite a different key on collision
  - A collision means distinct keys share a starting position
  - A lookup must follow the same rule as insertion
  wrong: 0
  fix: Keep both keys and compare them on lookup
  decoys:
  - Drop the existing record and keep only the latest arrival
  replies:
  - piece: Drop the existing record and keep only the latest arrival
    note: Losing one record makes a legitimate lookup fail.
- key: decision
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: Every ID ends in zero. What reduces clustering with ten buckets?
  reference_answer: The last digit carries no distinction here.
  difficulty: 2
  format: blanks
  text: My decision is {{Mix information from other digits}}.
  decoys:
  - Use the final digit alone
  replies:
  - piece: Use the final digit alone
    note: The last digit carries no distinction here.
- key: new-case
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: At a cloakroom with 10 slots, probe forward from occupied 8 past occupied 9 and 0. Which free slot
    comes next?
  reference_answer: After nine the search wraps through zero.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: another-trace
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?
  reference_answer: The full IDs are distinct.
  difficulty: 2
  format: choice
  options:
  - text: Yes, both are the same order
    note: The full IDs are distinct.
  - text: No, only their slots match
    correct: true
  case_of: trace
- key: another-measure
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: Three records share one bucket. Two distinct keys are added there. How many records now?
  reference_answer: Chaining retains all five keys.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: Every ID ends in zero. What reduces clustering with ten buckets?
  reference_answer: The last digit carries no distinction here.
  difficulty: 2
  format: choice
  options:
  - text: Use the final digit alone
    note: The last digit carries no distinction here.
  - text: Mix information from other digits
    correct: true
  case_of: repair
- key: another-decision
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: A chain contains keys 8, 18 and 28 in that order. How many key comparisons find 28?
  reference_answer: The matching key is third.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: hash-collisions
  kind: check
  dimension: application
  prompt: IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?
  reference_answer: The full IDs are distinct.
  difficulty: 2
  format: choice
  options:
  - text: Yes, both are the same order
    note: The full IDs are distinct.
  - text: No, only their slots match
    correct: true
  case_of: new-case
- key: count
  concept: hash-collisions
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Three records share one bucket. Two distinct keys are added there. How many records now?
  reference_answer: Chaining retains all five keys.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: hash-collisions
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Every ID ends in zero. What reduces clustering with ten buckets?
  reference_answer: The last digit carries no distinction here.
  difficulty: 3
  format: choice
  options:
  - text: Use the final digit alone
    note: The last digit carries no distinction here.
  - text: Mix information from other digits
    correct: true
- key: elsewhere
  concept: hash-collisions
  kind: end_check
  stage: transfer
  dimension: application
  prompt: At a cloakroom with 10 slots, probe forward from occupied 8 past occupied 9 and 0. Which free slot
    comes next?
  reference_answer: After nine the search wraps through zero.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
- key: first
  concept: hash-collisions
  kind: end_check
  stage: apply
  dimension: application
  prompt: IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?
  reference_answer: The full IDs are distinct.
  difficulty: 2
  format: choice
  options:
  - text: Yes, both are the same order
    note: The full IDs are distinct.
  - text: No, only their slots match
    correct: true
- key: sequence
  concept: hash-collisions
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Try occupied slot 7 of 8
  - Wrap to occupied slot 0
  - Store in free slot 1
  reference_answer: Try occupied slot 7 of 8 → Wrap to occupied slot 0 → Store in free slot 1
  difficulty: 2
  stage: apply
---

## Hash collisions {#prediction}
<!-- locator: Hash collisions -->
<!-- concept: hash-collisions -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: hash-collisions -->
<!-- short -->

A collision means distinct keys share a starting position. Chaining keeps a collection there. Linear probing searches subsequent slots and wraps at the end. A lookup must follow the same rule as insertion.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hash-collisions -->
<!-- short -->

**IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Keep both keys and compare them on lookup. Losing one record makes a legitimate lookup fail.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The last digit carries no distinction here.

**Check your result.** At a cloakroom with 10 slots, probe forward from occupied 8 past occupied 9 and 0. Which free slot comes next? 1. After nine the search wraps through zero.

## Hash collisions {#read}
<!-- locator: Full text -->

**IDs 12 and 22 use the last digit as their slot. Has one order been duplicated?** The full IDs are distinct.

A collision means distinct keys share a starting position. Chaining keeps a collection there. Linear probing searches subsequent slots and wraps at the end. A lookup must follow the same rule as insertion.

1. Try occupied slot 7 of 8
2. Wrap to occupied slot 0
3. Store in free slot 1

**A chain contains keys 8, 18 and 28 in that order. How many key comparisons find 28?** The matching key is third.

Keep both keys and compare them on lookup. Losing one record makes a legitimate lookup fail.

**Every ID ends in zero. What reduces clustering with ten buckets?** The last digit carries no distinction here.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
