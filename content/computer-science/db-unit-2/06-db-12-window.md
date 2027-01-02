---
slug: db-12-window
title: Window functions
objectives:
- What does a window compute?
- What does it not collapse?
concepts:
- db-window
exercises:
- key: trace
  concept: db-window
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the related rows
  - Compute over them
  - Keep every row
  reference_answer: Name the related rows → Compute over them → Keep every row
  difficulty: 2
- key: measure
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  prompt: "5 players, a window for rank. How many rows come back?"
  answer: 5
  tolerance: 0
  reference_answer: "None collapsed."
  difficulty: 2
- key: repair
  concept: db-window
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A window keeps the rows"
  difficulty: 2
  format: fix
  lines:
  - "A window is a group"
  - "A window keeps the rows"
  - The rule still needs a check
  wrong: 0
  fix: "A window keeps the rows"
  decoys:
  - "A window drops rows"
  replies:
  - piece: "A window drops rows"
    note: "An AI says a window is a group. Which step fails?"
- key: decision
  concept: db-window
  kind: check
  dimension: application
  prompt: "What does a window add?"
  reference_answer: "a number, without collapsing"
  difficulty: 2
  format: blanks
  text: "The answer is {{a number, without collapsing}}."
  decoys:
  - "a collapse"
  replies:
  - piece: "a collapse"
    note: "An AI says a window is a group. Which step fails?"
- key: new-case
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  prompt: "5 players, grouped. How many rows?"
  answer: 1
  tolerance: 0
  reference_answer: "Collapsed."
  difficulty: 2
- key: another-trace
  concept: db-window
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A league wants each player's row and their rank. Which keeps both?"
  reference_answer: "A window"
  difficulty: 2
  options:
  - text: "A window"
    correct: true
  - text: "A group"
    note: "An AI says a window is a group. Which step fails?"
- key: another-measure
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 5 players, a window for rank. How many rows come back?"
  answer: 5
  tolerance: 0
  reference_answer: "None collapsed."
  difficulty: 2
- key: another-repair
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. 5 players, grouped. How many rows?"
  answer: 1
  tolerance: 0
  reference_answer: "Collapsed."
  difficulty: 2
- key: another-decision
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 5 players, grouped. How many rows?"
  answer: 1
  tolerance: 0
  reference_answer: "Collapsed."
  difficulty: 2
- key: another-new-case
  concept: db-window
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "5 players, grouped. How many rows?"
  answer: 1
  tolerance: 0
  reference_answer: "Collapsed."
  difficulty: 2
- key: count
  concept: db-window
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows back from a window over 5?"
  reference_answer: "None collapsed."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: reason
  concept: db-window
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which collapses?"
  reference_answer: "A window keeps the rows."
  difficulty: 2
  format: choice
  options:
  - text: "A group"
    correct: true
  - text: "A window"
    note: "A window keeps the rows."
- key: elsewhere
  concept: db-window
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 5 players, grouped. How many rows?"
  answer: 1
  tolerance: 0
  reference_answer: "Collapsed."
  difficulty: 2
- key: first
  concept: db-window
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You want a running total and every game row. What do you use?"
  reference_answer: "The rows stay."
  difficulty: 2
  format: choice
  options:
  - text: "A window"
    correct: true
  - text: "A group"
    note: "The rows stay."
- key: sequence
  concept: db-window
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the related rows
  - Compute over them
  - Keep every row
  reference_answer: Name the related rows → Compute over them → Keep every row
  difficulty: 2
  stage: apply
---

## Window functions {#prediction}
<!-- locator: Window functions -->
<!-- concept: db-window -->
<!-- short -->

An AI says a window is a group. What does a window keep?

### Try it
An AI says a window is a group. What does a window keep?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-window -->
<!-- short -->

A window computes over related rows without collapsing them. You get the number and the rows.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-window -->
<!-- short -->

**An AI says a window is a group. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The rows stay. The number is added.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
You want each player's rank and their row. Group or window?

## Window functions {#read}
<!-- locator: Full text -->

**An AI says a window is a group. What does a window keep?** A window computes over related rows without collapsing them. You get the number and the rows.

1. Name the related rows
2. Compute over them
3. Keep every row

**5 players, a window for rank. How many rows come back?** None collapsed.

The rows stay. The number is added.

**What does a window add?** a number, without collapsing

### Compare the outcomes
A group would have collapsed the players. A window kept them and added the rank.

**Watch for this mistake.** An AI says a window is a group. Which step fails?

**Think back.** You want each player's rank and their row. Group or window?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
