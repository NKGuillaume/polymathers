---
slug: dsa-05-dynamic-arrays-doubling
title: 'Dynamic arrays: doubling'
objectives:
- A list has four items in four slots. Can the next append always fit in place?
- Which rule forces a copy on every append to a full array that cannot extend in place?
concepts:
- dsa-array-doubling
exercises:
- key: trace
  concept: dsa-array-doubling
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Fill four slots
  - Allocate eight and copy four
  - Write item five at index four
  reference_answer: Fill four slots → Allocate eight and copy four → Write item five at index four
  difficulty: 2
- key: measure
  concept: dsa-array-doubling
  kind: check
  dimension: application
  format: numeric
  prompt: Start with one slot. How many old items are copied in total by the time item 9 is appended?
  answer: 15
  tolerance: 0
  reference_answer: The full capacities were 1, 2, 4 and 8.
  difficulty: 2
- key: repair
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Amortized cost describes the whole sequence.
  difficulty: 2
  format: fix
  lines:
  - When full, double the capacity, copy the old items and write the new one
  - Over many appends, geometric growth makes the average cost constant
  - Budget one write for every individual append
  wrong: 2
  fix: Budget occasional bursts of copying
  decoys:
  - Reserve exactly one extra slot at every full append
  replies:
  - piece: Reserve exactly one extra slot at every full append
    note: Amortized cost describes the whole sequence.
- key: decision
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: Which rule forces a copy on every append to a full array that cannot extend in place?
  reference_answer: Adding a single slot leaves no room after the write.
  difficulty: 2
  format: blanks
  text: My decision is {{Grow by just one}}.
  decoys:
  - Double capacity above one
  replies:
  - piece: Double capacity above one
    note: Adding a single slot leaves no room after the write.
- key: new-case
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: A log doubles from capacity 8 when full. How many unused slots just after entry 9?
  reference_answer: Sixteen slots now hold nine entries.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: A list has four items in four slots. Can the next append always fit in place?
  reference_answer: A full backing array may need a new block.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: A full backing array may need a new block.
  case_of: trace
- key: another-measure
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: A buffer doubles from 2 slots. What capacity first fits 19 items?
  reference_answer: The capacities are 2, 4, 8, 16 and 32.
  difficulty: 2
  format: numeric
  answer: 32
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: Which rule forces a copy on every append to a full array that cannot extend in place?
  reference_answer: Adding a single slot leaves no room after the write.
  difficulty: 2
  format: choice
  options:
  - text: Grow by just one
    correct: true
  - text: Double capacity above one
    note: Adding a single slot leaves no room after the write.
  case_of: repair
- key: another-decision
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: Start with one slot. How many old items are copied in total by the time item 9 is appended?
  reference_answer: The full capacities were 1, 2, 4 and 8.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-array-doubling
  kind: check
  dimension: application
  prompt: A recording buffer doubles from capacity 1 and never shrinks. How many old frames are copied in
    total while saving its first nine frames?
  reference_answer: Copies occur at 1, 2, 4 and 8.
  difficulty: 3
  format: numeric
  answer: 15
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-array-doubling
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A buffer doubles from 2 slots. What capacity first fits 19 items?
  reference_answer: The capacities are 2, 4, 8, 16 and 32.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{32}}
- key: reason
  concept: dsa-array-doubling
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which rule forces a copy on every append to a full array that cannot extend in place?
  reference_answer: Adding a single slot leaves no room after the write.
  difficulty: 3
  format: choice
  options:
  - text: Grow by just one
    correct: true
  - text: Double capacity above one
    note: Adding a single slot leaves no room after the write.
- key: elsewhere
  concept: dsa-array-doubling
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A recording buffer doubles from capacity 1 and never shrinks. How many old frames are copied in
    total while saving its first nine frames?
  reference_answer: Copies occur at 1, 2, 4 and 8.
  difficulty: 3
  format: numeric
  answer: 15
  tolerance: 0
- key: first
  concept: dsa-array-doubling
  kind: end_check
  stage: apply
  dimension: application
  prompt: A list has four items in four slots. Can the next append always fit in place?
  reference_answer: A full backing array may need a new block.
  difficulty: 2
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: A full backing array may need a new block.
- key: sequence
  concept: dsa-array-doubling
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Fill four slots
  - Allocate eight and copy four
  - Write item five at index four
  reference_answer: Fill four slots → Allocate eight and copy four → Write item five at index four
  difficulty: 2
  stage: apply
---

## Dynamic arrays: doubling {#prediction}
<!-- locator: Dynamic arrays: doubling -->
<!-- concept: dsa-array-doubling -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-array-doubling -->
<!-- short -->

When full, double the capacity, copy the old items and write the new one. A single append can cost linear time. Over many appends, geometric growth makes the average cost constant.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-array-doubling -->
<!-- short -->

**A list has four items in four slots. Can the next append always fit in place?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Budget occasional bursts of copying. Amortized cost describes the whole sequence.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Adding a single slot leaves no room after the write.

**Check your result.** A log doubles from capacity 8 when full. How many unused slots just after entry 9? 7. Sixteen slots now hold nine entries.

## Dynamic arrays: doubling {#read}
<!-- locator: Full text -->

**A list has four items in four slots. Can the next append always fit in place?** A full backing array may need a new block.

When full, double the capacity, copy the old items and write the new one. A single append can cost linear time. Over many appends, geometric growth makes the average cost constant.

1. Fill four slots
2. Allocate eight and copy four
3. Write item five at index four

**Start with one slot. How many old items are copied in total by the time item 9 is appended?** The full capacities were 1, 2, 4 and 8.

Budget occasional bursts of copying. Amortized cost describes the whole sequence.

**Which rule forces a copy on every append to a full array that cannot extend in place?** Adding a single slot leaves no room after the write.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
