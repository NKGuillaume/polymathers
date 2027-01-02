---
slug: db-10-grouping
title: Grouping and aggregates
objectives:
- What does grouping collapse?
- What is an aggregate?
concepts:
- db-group
exercises:
- key: trace
  concept: db-group
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the group
  - Collapse the rows
  - Compute the aggregate
  reference_answer: Name the group → Collapse the rows → Compute the aggregate
  difficulty: 2
- key: measure
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  prompt: "6 players, 2 teams. How many rows after grouping by team?"
  answer: 2
  tolerance: 0
  reference_answer: "One per team."
  difficulty: 2
- key: repair
  concept: db-group
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Grouping collapses rows"
  difficulty: 2
  format: fix
  lines:
  - "Grouping keeps every row"
  - "Grouping collapses rows"
  - The rule still needs a check
  wrong: 0
  fix: "Grouping collapses rows"
  decoys:
  - "An aggregate is a row"
  replies:
  - piece: "An aggregate is a row"
    note: "An AI says grouping keeps every row. Which step fails?"
- key: decision
  concept: db-group
  kind: check
  dimension: application
  prompt: "What is an aggregate?"
  reference_answer: "a number per group"
  difficulty: 2
  format: blanks
  text: "The answer is {{a number per group}}."
  decoys:
  - "a row"
  replies:
  - piece: "a row"
    note: "An AI says grouping keeps every row. Which step fails?"
- key: new-case
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  prompt: "6 players, no grouping. How many rows?"
  answer: 6
  tolerance: 0
  reference_answer: "No collapse."
  difficulty: 2
- key: another-trace
  concept: db-group
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A league wants points per team. What collapses the player rows?"
  reference_answer: "Grouping by team"
  difficulty: 2
  options:
  - text: "Grouping by team"
    correct: true
  - text: "A filter"
    note: "An AI says grouping keeps every row. Which step fails?"
- key: another-measure
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 6 players, 2 teams. How many rows after grouping by team?"
  answer: 2
  tolerance: 0
  reference_answer: "One per team."
  difficulty: 2
- key: another-repair
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. 6 players, no grouping. How many rows?"
  answer: 6
  tolerance: 0
  reference_answer: "No collapse."
  difficulty: 2
- key: another-decision
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 6 players, no grouping. How many rows?"
  answer: 6
  tolerance: 0
  reference_answer: "No collapse."
  difficulty: 2
- key: another-new-case
  concept: db-group
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "6 players, no grouping. How many rows?"
  answer: 6
  tolerance: 0
  reference_answer: "No collapse."
  difficulty: 2
- key: count
  concept: db-group
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows after grouping 6 players into 2 teams?"
  reference_answer: "One per team."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: db-group
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is an aggregate?"
  reference_answer: "A sum is per group."
  difficulty: 2
  format: choice
  options:
  - text: "The sum of points"
    correct: true
  - text: "A player row"
    note: "A sum is per group."
- key: elsewhere
  concept: db-group
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 6 players, no grouping. How many rows?"
  answer: 6
  tolerance: 0
  reference_answer: "No collapse."
  difficulty: 2
- key: first
  concept: db-group
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You group by team and count players. One team has 4. What is that count?"
  reference_answer: "The count is the aggregate."
  difficulty: 2
  format: choice
  options:
  - text: "4"
    correct: true
  - text: "1"
    note: "The count is the aggregate."
- key: sequence
  concept: db-group
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the group
  - Collapse the rows
  - Compute the aggregate
  reference_answer: Name the group → Collapse the rows → Compute the aggregate
  difficulty: 2
  stage: apply
---

## Grouping and aggregates {#prediction}
<!-- locator: Grouping and aggregates -->
<!-- concept: db-group -->
<!-- short -->

An AI says grouping keeps every row. What does it collapse?

### Try it
An AI says grouping keeps every row. What does it collapse?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-group -->
<!-- short -->

Grouping collapses rows. An aggregate is the number you compute per group.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-group -->
<!-- short -->

**An AI says grouping keeps every row. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Collapse. One number per group.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Three players, one team. How many rows after grouping by team?

## Grouping and aggregates {#read}
<!-- locator: Full text -->

**An AI says grouping keeps every row. What does it collapse?** Grouping collapses rows. An aggregate is the number you compute per group.

1. Name the group
2. Collapse the rows
3. Compute the aggregate

**6 players, 2 teams. How many rows after grouping by team?** One per team.

Collapse. One number per group.

**What is an aggregate?** a number per group

### Compare the outcomes
Every row was before the group. After it, one number per group.

**Watch for this mistake.** An AI says grouping keeps every row. Which step fails?

**Think back.** Three players, one team. How many rows after grouping by team?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
