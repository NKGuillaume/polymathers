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
  prompt: Order the steps to trace this case. Try occupied slot 7 of 8.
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: Losing one record makes a legitimate lookup fail. Replacing a different key makes its next lookup
      fail. Find an empty slot or a matching key.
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
  prompt: At a cloakroom with 10 slots, probe forward from occupied 8 past occupied 9 and 0. Which free
    slot comes next?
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
  kind: check
  case_of: repair
  format: numeric
  concept: hash-collisions
  prompt: Probe slot 4 in a five-slot table. Slots 4 and 0 are full, then 1 is free. How many slots do
    you inspect?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Count the free slot after wrapping.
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
  prompt: Eight slots are numbered from zero. Starting at 6, slots 6, 7 and 0 are occupied. Which slot
    does linear probing use next?
  reference_answer: After seven the scan wraps to zero, then one.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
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
  prompt: Eight slots are numbered from zero. Starting at 6, slots 6, 7 and 0 are occupied. Which slot
    does linear probing use next?
  reference_answer: After seven the scan wraps to zero, then one.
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
  prompt: Put the reasoning in order, starting with the given data.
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hash-collisions -->
<!-- short -->

A collision means distinct keys share a starting position. Chaining keeps a collection there. Linear probing searches subsequent slots and wraps at the end. A lookup must follow the same rule as insertion.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hash-collisions -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Keep both keys and compare them on lookup. Losing one record makes a legitimate lookup fail.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What stops a failed lookup if every slot is occupied?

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

### Compare the outcomes
Probe from slot 7 in an eight-slot table. Only 7 and 0 are occupied.

1. Probe 1 → 7 is full → Wrap to 0
2. Probe 2 → 0 is full → Advance to 1
3. Probe 3 → 1 is empty → Insert here

**Watch for this mistake.** Replacing a different key makes its next lookup fail. Find an empty slot or a matching key.

**Think back.** What stops a failed lookup if every slot is occupied?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
