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
  prompt: Order the steps to trace this case. Fill four slots.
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: Amortized cost describes the whole sequence. Growing by one copies four old entries, then five,
      then six. Doubling leaves room for several cheap writes.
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
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-array-doubling
  prompt: Capacity doubles from eight when full. How many old entries are copied on the append that brings
    the size to 17?
  answer: 16
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The earlier growth to 16 is already complete.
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
  prompt: A recording buffer doubles from capacity 1 and never shrinks. How many old frames are copied
    in total while saving its first nine frames?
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
  prompt: A recording buffer doubles from capacity 1 and never shrinks. How many old frames are copied
    in total while saving its first nine frames?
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-array-doubling -->
<!-- short -->

When full, double the capacity, copy the old items and write the new one. A single append can cost linear time. Over many appends, geometric growth makes the average cost constant.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-array-doubling -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Budget occasional bursts of copying. Amortized cost describes the whole sequence.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Would an average cost guarantee a deadline for item nine?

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

### Compare the outcomes
A buffer starts full at four. Count old entries copied on each append.

1. Item 5 → Grow to 8 → 4 copies
2. Item 6 → Room for 2 → 0 copies
3. Item 9 → Grow to 16 → 8 copies

**Watch for this mistake.** Growing by one copies four old entries, then five, then six. Doubling leaves room for several cheap writes.

**Think back.** Would an average cost guarantee a deadline for item nine?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
