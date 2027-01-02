---
slug: db-09-left-joins
title: Left joins
objectives:
- Which side is kept whole?
- What fills a missing match?
concepts:
- db-left
exercises:
- key: trace
  concept: db-left
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Keep every left row
  - Fill matches
  - Leave blanks where there is no match
  reference_answer: Keep every left row → Fill matches → Leave blanks where there is no match
  difficulty: 2
- key: measure
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  prompt: "5 players, 4 with a team. How many rows from a left join?"
  answer: 5
  tolerance: 0
  reference_answer: "Every player."
  difficulty: 2
- key: repair
  concept: db-left
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A left join keeps every left row"
  difficulty: 2
  format: fix
  lines:
  - "A left join is an inner join"
  - "A left join keeps every left row"
  - The rule still needs a check
  wrong: 0
  fix: "A left join keeps every left row"
  decoys:
  - "A missing match is dropped"
  replies:
  - piece: "A missing match is dropped"
    note: "An AI says left is inner. Which step fails?"
- key: decision
  concept: db-left
  kind: check
  dimension: application
  prompt: "What fills a missing match?"
  reference_answer: "a blank"
  difficulty: 2
  format: blanks
  text: "The answer is {{a blank}}."
  decoys:
  - "a drop"
  replies:
  - piece: "a drop"
    note: "An AI says left is inner. Which step fails?"
- key: new-case
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  prompt: "3 players, all with teams. How many rows?"
  answer: 3
  tolerance: 0
  reference_answer: "All match, so same as inner."
  difficulty: 2
- key: another-trace
  concept: db-left
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A league wants every player, including those with no team. Which join?"
  reference_answer: "Left"
  difficulty: 2
  options:
  - text: "Left"
    correct: true
  - text: "Inner"
    note: "An AI says left is inner. Which step fails?"
- key: another-measure
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 5 players, 4 with a team. How many rows from a left join?"
  answer: 5
  tolerance: 0
  reference_answer: "Every player."
  difficulty: 2
- key: another-repair
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. 3 players, all with teams. How many rows?"
  answer: 3
  tolerance: 0
  reference_answer: "All match, so same as inner."
  difficulty: 2
- key: another-decision
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 3 players, all with teams. How many rows?"
  answer: 3
  tolerance: 0
  reference_answer: "All match, so same as inner."
  difficulty: 2
- key: another-new-case
  concept: db-left
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "3 players, all with teams. How many rows?"
  answer: 3
  tolerance: 0
  reference_answer: "All match, so same as inner."
  difficulty: 2
- key: count
  concept: db-left
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows from 5 players, 4 matched?"
  reference_answer: "Every player."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: reason
  concept: db-left
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "What is in the team column for a player with no team?"
  reference_answer: "Left keeps the player."
  difficulty: 2
  format: choice
  options:
  - text: "A blank"
    correct: true
  - text: "The player is dropped"
    note: "Left keeps the player."
- key: elsewhere
  concept: db-left
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 3 players, all with teams. How many rows?"
  answer: 3
  tolerance: 0
  reference_answer: "All match, so same as inner."
  difficulty: 2
- key: first
  concept: db-left
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You want every team, including those with no players. Which side is the teams table?"
  reference_answer: "Left is the side you keep."
  difficulty: 2
  format: choice
  options:
  - text: "The left"
    correct: true
  - text: "The right"
    note: "Left is the side you keep."
- key: sequence
  concept: db-left
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Keep every left row
  - Fill matches
  - Leave blanks where there is no match
  reference_answer: Keep every left row → Fill matches → Leave blanks where there is no match
  difficulty: 2
  stage: apply
---

## Left joins {#prediction}
<!-- locator: Left joins -->
<!-- concept: db-left -->
<!-- short -->

An AI says a left join is an inner join. What does the left side keep?

### Try it
An AI says a left join is an inner join. What does the left side keep?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-left -->
<!-- short -->

A left join keeps every row on the left, with blanks where the right has no match.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-left -->
<!-- short -->

**An AI says left is inner. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Every left row. Blanks on the right.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
A player with no team. What is in the team column?

## Left joins {#read}
<!-- locator: Full text -->

**An AI says a left join is an inner join. What does the left side keep?** A left join keeps every row on the left, with blanks where the right has no match.

1. Keep every left row
2. Fill matches
3. Leave blanks where there is no match

**5 players, 4 with a team. How many rows from a left join?** Every player.

Every left row. Blanks on the right.

**What fills a missing match?** a blank

### Compare the outcomes
Inner would have dropped the player. Left kept them, with a blank.

**Watch for this mistake.** An AI says left is inner. Which step fails?

**Think back.** A player with no team. What is in the team column?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
