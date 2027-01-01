---
slug: dsa-32-dynamic-programming-with-a-table
title: Dynamic programming with a table
objectives:
- A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the last move?
- How many previous counts must be kept to compute just the next one?
concepts:
- dynamic-programming
exercises:
- key: trace
  concept: dynamic-programming
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Set ways for 0 and 1 to 1
  - Compute ways for 2 as 2
  - Compute ways for 3 as 3
  reference_answer: Set ways for 0 and 1 to 1 → Compute ways for 2 as 2 → Compute ways for 3 as 3
  difficulty: 2
- key: measure
  concept: dynamic-programming
  kind: check
  dimension: application
  format: numeric
  prompt: Using jumps of one or two, how many routes cover 5 blocks?
  answer: 8
  tolerance: 0
  reference_answer: The counts from zero are 1, 1, 2, 3, 5, 8.
  difficulty: 2
- key: repair
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Each cell reads the preceding two answers.
  difficulty: 2
  format: fix
  lines:
  - Bottom-up dynamic programming writes base answers first
  - For jumps of one or two, count the empty route once and add the two predecessor counts
  - Fill from the largest distance downward using smaller unfilled entries
  wrong: 2
  fix: Fill upward starting at the base cases
  decoys:
  - Use zero for every unfinished predecessor
  replies:
  - piece: Use zero for every unfinished predecessor
    note: Each cell reads the preceding two answers.
- key: decision
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many previous counts must be kept to compute just the next one?
  reference_answer: The recurrence only reads two positions.
  difficulty: 2
  format: blanks
  text: My decision is {{Two}}.
  decoys:
  - Every earlier count
  replies:
  - piece: Every earlier count
    note: The recurrence only reads two positions.
- key: new-case
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: A staircase has 8 ways to reach step 5 and 13 to reach step 6. With the same jump rule how many
    reach 7?
  reference_answer: The last jump starts at either 5 or 6.
  difficulty: 2
  format: numeric
  answer: 21
  tolerance: 0
- key: another-trace
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the
    last move?
  reference_answer: The final move partitions the routes into two disjoint groups.
  difficulty: 2
  format: choice
  options:
  - text: n minus one and n minus two
    correct: true
  - text: Only n minus one
    note: The final move partitions the routes into two disjoint groups.
  case_of: trace
- key: another-measure
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Jumps of one or two reach positions 2 and 3 in two and three ways. Count routes to 4.
  reference_answer: The last jump comes from one of those positions.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many previous counts must be kept to compute just the next one?
  reference_answer: The recurrence only reads two positions.
  difficulty: 2
  format: choice
  options:
  - text: Two
    correct: true
  - text: Every earlier count
    note: The recurrence only reads two positions.
  case_of: repair
- key: another-decision
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Using jumps of one or two, how many routes cover 5 blocks?
  reference_answer: The counts from zero are 1, 1, 2, 3, 5, 8.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the
    last move?
  reference_answer: The final move partitions the routes into two disjoint groups.
  difficulty: 2
  format: choice
  options:
  - text: n minus one and n minus two
    correct: true
  - text: Only n minus one
    note: The final move partitions the routes into two disjoint groups.
  case_of: new-case
- key: count
  concept: dynamic-programming
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Jumps of one or two reach positions 2 and 3 in two and three ways. Count routes to 4.
  reference_answer: The last jump comes from one of those positions.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: dynamic-programming
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: How many previous counts must be kept to compute just the next one?
  reference_answer: The recurrence only reads two positions.
  difficulty: 3
  format: choice
  options:
  - text: Two
    correct: true
  - text: Every earlier count
    note: The recurrence only reads two positions.
- key: elsewhere
  concept: dynamic-programming
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A staircase has 8 ways to reach step 5 and 13 to reach step 6. With the same jump rule how many
    reach 7?
  reference_answer: The last jump starts at either 5 or 6.
  difficulty: 3
  format: numeric
  answer: 21
  tolerance: 0
- key: first
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  prompt: A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the
    last move?
  reference_answer: The final move partitions the routes into two disjoint groups.
  difficulty: 2
  format: choice
  options:
  - text: n minus one and n minus two
    correct: true
  - text: Only n minus one
    note: The final move partitions the routes into two disjoint groups.
- key: sequence
  concept: dynamic-programming
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Set ways for 0 and 1 to 1
  - Compute ways for 2 as 2
  - Compute ways for 3 as 3
  reference_answer: Set ways for 0 and 1 to 1 → Compute ways for 2 as 2 → Compute ways for 3 as 3
  difficulty: 2
  stage: apply
---

## Dynamic programming with a table {#prediction}
<!-- locator: Dynamic programming with a table -->
<!-- concept: dynamic-programming -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dynamic-programming -->
<!-- short -->

Bottom-up dynamic programming writes base answers first. Fill a state only after its dependencies are ready. For jumps of one or two, count the empty route once and add the two predecessor counts.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dynamic-programming -->
<!-- short -->

**A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the last move?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Fill upward starting at the base cases. Each cell reads the preceding two answers.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The recurrence only reads two positions.

**Check your result.** A staircase has 8 ways to reach step 5 and 13 to reach step 6. With the same jump rule how many reach 7? 21. The last jump starts at either 5 or 6.

## Dynamic programming with a table {#read}
<!-- locator: Full text -->

**A trip of n blocks ends with a move of one or two blocks. Which smaller distances can precede the last move?** The final move partitions the routes into two disjoint groups.

Bottom-up dynamic programming writes base answers first. Fill a state only after its dependencies are ready. For jumps of one or two, count the empty route once and add the two predecessor counts.

1. Set ways for 0 and 1 to 1
2. Compute ways for 2 as 2
3. Compute ways for 3 as 3

**Using jumps of one or two, how many routes cover 5 blocks?** The counts from zero are 1, 1, 2, 3, 5, 8.

Fill upward starting at the base cases. Each cell reads the preceding two answers.

**How many previous counts must be kept to compute just the next one?** The recurrence only reads two positions.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
