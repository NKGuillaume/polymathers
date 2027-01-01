---
slug: dsa-12-sliding-window
title: Sliding window
objectives:
- The dashboard shows the last three minutes. What should happen to the oldest count when a new minute arrives?
- When the width is one, what is the running sum?
concepts:
- dsa-rolling-window
exercises:
- key: trace
  concept: dsa-rolling-window
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Start with 2 + 8 + 3 = 13
  - Remove 2 to leave 11
  - Add 6 to reach 17
  reference_answer: Start with 2 + 8 + 3 = 13 → Remove 2 to leave 11 → Add 6 to reach 17
  difficulty: 2
- key: measure
  concept: dsa-rolling-window
  kind: check
  dimension: application
  format: numeric
  prompt: What is the largest sum of two consecutive counts in [8, 1, 4, 7]?
  answer: 11
  tolerance: 0
  reference_answer: The windows sum to 9, 5 and 11.
  difficulty: 2
- key: repair
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Picking 8 and 7 skips two minutes.
  difficulty: 2
  format: fix
  lines:
  - Choose the largest values anywhere
  - A fixed window keeps a running aggregate over adjacent entries
  - Each slide then needs two arithmetic operations
  wrong: 0
  fix: Keep only adjacent readings
  decoys:
  - Replace the smallest item even if it is inside the window
  replies:
  - piece: Replace the smallest item even if it is inside the window
    note: Picking 8 and 7 skips two minutes.
- key: decision
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: When the width is one, what is the running sum?
  reference_answer: Each previous reading leaves at once.
  difficulty: 2
  format: blanks
  text: My decision is {{The current reading}}.
  decoys:
  - The total so far
  replies:
  - piece: The total so far
    note: Each previous reading leaves at once.
- key: new-case
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: How many complete four-day windows fit in a ten-day record if they advance daily?
  reference_answer: They start on days one through seven.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: The dashboard shows the last three minutes. What should happen to the oldest count when a new minute
    arrives?
  reference_answer: Only three minutes belong in the total.
  difficulty: 2
  format: choice
  options:
  - text: Keep it forever
    note: Only three minutes belong in the total.
  - text: Subtract it
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: A window totals 19. Four leaves and nine enters. New total?
  reference_answer: Subtract four then add nine.
  difficulty: 2
  format: numeric
  answer: 24
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: When the width is one, what is the running sum?
  reference_answer: Each previous reading leaves at once.
  difficulty: 2
  format: choice
  options:
  - text: The current reading
    correct: true
  - text: The total so far
    note: Each previous reading leaves at once.
  case_of: repair
- key: another-decision
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: What is the largest sum of two consecutive counts in [8, 1, 4, 7]?
  reference_answer: The windows sum to 9, 5 and 11.
  difficulty: 2
  format: numeric
  answer: 11
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-rolling-window
  kind: check
  dimension: application
  prompt: The dashboard shows the last three minutes. What should happen to the oldest count when a new minute
    arrives?
  reference_answer: Only three minutes belong in the total.
  difficulty: 2
  format: choice
  options:
  - text: Keep it forever
    note: Only three minutes belong in the total.
  - text: Subtract it
    correct: true
  case_of: new-case
- key: count
  concept: dsa-rolling-window
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A window totals 19. Four leaves and nine enters. New total?
  reference_answer: Subtract four then add nine.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{24}}
- key: reason
  concept: dsa-rolling-window
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: When the width is one, what is the running sum?
  reference_answer: Each previous reading leaves at once.
  difficulty: 3
  format: choice
  options:
  - text: The current reading
    correct: true
  - text: The total so far
    note: Each previous reading leaves at once.
- key: elsewhere
  concept: dsa-rolling-window
  kind: end_check
  stage: transfer
  dimension: application
  prompt: How many complete four-day windows fit in a ten-day record if they advance daily?
  reference_answer: They start on days one through seven.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
- key: first
  concept: dsa-rolling-window
  kind: end_check
  stage: apply
  dimension: application
  prompt: The dashboard shows the last three minutes. What should happen to the oldest count when a new minute
    arrives?
  reference_answer: Only three minutes belong in the total.
  difficulty: 2
  format: choice
  options:
  - text: Keep it forever
    note: Only three minutes belong in the total.
  - text: Subtract it
    correct: true
- key: sequence
  concept: dsa-rolling-window
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Start with 2 + 8 + 3 = 13
  - Remove 2 to leave 11
  - Add 6 to reach 17
  reference_answer: Start with 2 + 8 + 3 = 13 → Remove 2 to leave 11 → Add 6 to reach 17
  difficulty: 2
  stage: apply
---

## Sliding window {#prediction}
<!-- locator: Sliding window -->
<!-- concept: dsa-rolling-window -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-rolling-window -->
<!-- short -->

A fixed window keeps a running aggregate over adjacent entries. Subtract the departing value, add the arriving value and move both boundaries. Each slide then needs two arithmetic operations.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-rolling-window -->
<!-- short -->

**The dashboard shows the last three minutes. What should happen to the oldest count when a new minute arrives?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Keep only adjacent readings. Picking 8 and 7 skips two minutes.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Each previous reading leaves at once.

**Check your result.** How many complete four-day windows fit in a ten-day record if they advance daily? 7. They start on days one through seven.

## Sliding window {#read}
<!-- locator: Full text -->

**The dashboard shows the last three minutes. What should happen to the oldest count when a new minute arrives?** Only three minutes belong in the total.

A fixed window keeps a running aggregate over adjacent entries. Subtract the departing value, add the arriving value and move both boundaries. Each slide then needs two arithmetic operations.

1. Start with 2 + 8 + 3 = 13
2. Remove 2 to leave 11
3. Add 6 to reach 17

**What is the largest sum of two consecutive counts in [8, 1, 4, 7]?** The windows sum to 9, 5 and 11.

Keep only adjacent readings. Picking 8 and 7 skips two minutes.

**When the width is one, what is the running sum?** Each previous reading leaves at once.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
