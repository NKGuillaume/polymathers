---
slug: dsa-04-arrays
title: Arrays
objectives:
- A courier knows the pickup index. Must the computer inspect earlier array slots?
- A playlist is read by position thousands of times. Which supports direct indexing?
concepts:
- contiguous-arrays
exercises:
- key: trace
  concept: contiguous-arrays
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Start at byte 100
  - Skip three slots of four bytes
  - Read byte address 112
  reference_answer: Start at byte 100 → Skip three slots of four bytes → Read byte address 112
  difficulty: 2
- key: measure
  concept: contiguous-arrays
  kind: check
  dimension: application
  format: numeric
  prompt: Six items occupy indices 0 to 5. Insert at index 2 with spare capacity. How many shift?
  answer: 4
  tolerance: 0
  reference_answer: Indices 2 through 5 must move.
  difficulty: 2
- key: repair
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A forward copy overwrites the next unread item.
  difficulty: 2
  format: fix
  lines:
  - A contiguous array stores equal-width slots side by side
  - Move the suffix left to right in place
  - Inserting in the middle must preserve the order of the suffix
  wrong: 1
  fix: Move the last item first and work backward
  decoys:
  - Copy the first item into the next slot before reading it
  replies:
  - piece: Copy the first item into the next slot before reading it
    note: A forward copy overwrites the next unread item.
- key: decision
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: A playlist is read by position thousands of times. Which supports direct indexing?
  reference_answer: Links do not reveal the address of an arbitrary position.
  difficulty: 2
  format: blanks
  text: My decision is {{Array}}.
  decoys:
  - Singly linked chain
  replies:
  - piece: Singly linked chain
    note: Links do not reveal the address of an arbitrary position.
- key: new-case
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: A sample buffer starts at byte 80. Each slot takes 8 bytes. Where does index 5 start?
  reference_answer: Add 40 bytes to the base.
  difficulty: 2
  format: numeric
  answer: 120
  tolerance: 0
- key: another-trace
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: A courier knows the pickup index. Must the computer inspect earlier array slots?
  reference_answer: Equal slot widths turn an index into an offset.
  difficulty: 2
  format: choice
  options:
  - text: Yes, from slot zero
    note: Equal slot widths turn an index into an offset.
  - text: No, it can compute the address
    correct: true
  case_of: trace
- key: another-measure
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: How many items shift when appending to a 14-item array with spare space?
  reference_answer: No item lies to the right.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: A playlist is read by position thousands of times. Which supports direct indexing?
  reference_answer: Links do not reveal the address of an arbitrary position.
  difficulty: 2
  format: choice
  options:
  - text: Singly linked chain
    note: Links do not reveal the address of an arbitrary position.
  - text: Array
    correct: true
  case_of: repair
- key: another-decision
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: Six items occupy indices 0 to 5. Insert at index 2 with spare capacity. How many shift?
  reference_answer: Indices 2 through 5 must move.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: contiguous-arrays
  kind: check
  dimension: application
  prompt: A courier knows the pickup index. Must the computer inspect earlier array slots?
  reference_answer: Equal slot widths turn an index into an offset.
  difficulty: 2
  format: choice
  options:
  - text: Yes, from slot zero
    note: Equal slot widths turn an index into an offset.
  - text: No, it can compute the address
    correct: true
  case_of: new-case
- key: count
  concept: contiguous-arrays
  kind: end_check
  stage: recall
  dimension: recall
  prompt: How many items shift when appending to a 14-item array with spare space?
  reference_answer: No item lies to the right.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0}}
- key: reason
  concept: contiguous-arrays
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A playlist is read by position thousands of times. Which supports direct indexing?
  reference_answer: Links do not reveal the address of an arbitrary position.
  difficulty: 3
  format: choice
  options:
  - text: Singly linked chain
    note: Links do not reveal the address of an arbitrary position.
  - text: Array
    correct: true
- key: elsewhere
  concept: contiguous-arrays
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A sample buffer starts at byte 80. Each slot takes 8 bytes. Where does index 5 start?
  reference_answer: Add 40 bytes to the base.
  difficulty: 3
  format: numeric
  answer: 120
  tolerance: 0
- key: first
  concept: contiguous-arrays
  kind: end_check
  stage: apply
  dimension: application
  prompt: A courier knows the pickup index. Must the computer inspect earlier array slots?
  reference_answer: Equal slot widths turn an index into an offset.
  difficulty: 2
  format: choice
  options:
  - text: Yes, from slot zero
    note: Equal slot widths turn an index into an offset.
  - text: No, it can compute the address
    correct: true
- key: sequence
  concept: contiguous-arrays
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Start at byte 100
  - Skip three slots of four bytes
  - Read byte address 112
  reference_answer: Start at byte 100 → Skip three slots of four bytes → Read byte address 112
  difficulty: 2
  stage: apply
---

## Arrays {#prediction}
<!-- locator: Arrays -->
<!-- concept: contiguous-arrays -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: contiguous-arrays -->
<!-- short -->

A contiguous array stores equal-width slots side by side. Starting at zero, multiply the index by the width and add the base address. Inserting in the middle must preserve the order of the suffix.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: contiguous-arrays -->
<!-- short -->

**A courier knows the pickup index. Must the computer inspect earlier array slots?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Move the last item first and work backward. A forward copy overwrites the next unread item.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Links do not reveal the address of an arbitrary position.

**Check your result.** A sample buffer starts at byte 80. Each slot takes 8 bytes. Where does index 5 start? 120. Add 40 bytes to the base.

## Arrays {#read}
<!-- locator: Full text -->

**A courier knows the pickup index. Must the computer inspect earlier array slots?** Equal slot widths turn an index into an offset.

A contiguous array stores equal-width slots side by side. Starting at zero, multiply the index by the width and add the base address. Inserting in the middle must preserve the order of the suffix.

1. Start at byte 100
2. Skip three slots of four bytes
3. Read byte address 112

**Six items occupy indices 0 to 5. Insert at index 2 with spare capacity. How many shift?** Indices 2 through 5 must move.

Move the last item first and work backward. A forward copy overwrites the next unread item.

**A playlist is read by position thousands of times. Which supports direct indexing?** Links do not reveal the address of an arbitrary position.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
