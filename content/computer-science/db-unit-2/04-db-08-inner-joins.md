---
slug: db-08-inner-joins
title: Inner joins
objectives:
- Which rows survive?
- What happens to a row with no match?
concepts:
- db-inner
exercises:
- key: trace
  concept: db-inner
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Match on the key
  - Keep the matches
  - Drop the rest
  reference_answer: Match on the key → Keep the matches → Drop the rest
  difficulty: 2
- key: measure
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  prompt: "5 players, 4 with a team. How many survive an inner join?"
  answer: 4
  tolerance: 0
  reference_answer: "The one with no team is dropped."
  difficulty: 2
- key: repair
  concept: db-inner
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "An inner join keeps matches"
  difficulty: 2
  format: fix
  lines:
  - "A join keeps every row"
  - "An inner join keeps matches"
  - The rule still needs a check
  wrong: 0
  fix: "An inner join keeps matches"
  decoys:
  - "No match still appears"
  replies:
  - piece: "No match still appears"
    note: "An AI says a join keeps every row. Which step fails?"
- key: decision
  concept: db-inner
  kind: check
  dimension: application
  prompt: "What is dropped?"
  reference_answer: "a row with no match"
  difficulty: 2
  format: blanks
  text: "The answer is {{a row with no match}}."
  decoys:
  - "a row with a match"
  replies:
  - piece: "a row with a match"
    note: "An AI says a join keeps every row. Which step fails?"
- key: new-case
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  prompt: "3 players, all with teams. How many survive?"
  answer: 3
  tolerance: 0
  reference_answer: "All match."
  difficulty: 2
- key: another-trace
  concept: db-inner
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A league joins players to teams. A player has no team. Do they appear?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "An AI says a join keeps every row. Which step fails?"
- key: another-measure
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 5 players, 4 with a team. How many survive an inner join?"
  answer: 4
  tolerance: 0
  reference_answer: "The one with no team is dropped."
  difficulty: 2
- key: another-repair
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. 3 players, all with teams. How many survive?"
  answer: 3
  tolerance: 0
  reference_answer: "All match."
  difficulty: 2
- key: another-decision
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 3 players, all with teams. How many survive?"
  answer: 3
  tolerance: 0
  reference_answer: "All match."
  difficulty: 2
- key: another-new-case
  concept: db-inner
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "3 players, all with teams. How many survive?"
  answer: 3
  tolerance: 0
  reference_answer: "All match."
  difficulty: 2
- key: count
  concept: db-inner
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Survivors of 5 with 4 matched?"
  reference_answer: "The one with no team is dropped."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: db-inner
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which join drops a row with no match?"
  reference_answer: "Inner means matches only."
  difficulty: 2
  format: choice
  options:
  - text: "Inner"
    correct: true
  - text: "One that keeps the left side"
    note: "Inner means matches only."
- key: elsewhere
  concept: db-inner
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 3 players, all with teams. How many survive?"
  answer: 3
  tolerance: 0
  reference_answer: "All match."
  difficulty: 2
- key: first
  concept: db-inner
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Every team has players and one player has no team. Who is missing?"
  reference_answer: "No match, no row."
  difficulty: 2
  format: choice
  options:
  - text: "That player"
    correct: true
  - text: "Nobody"
    note: "No match, no row."
- key: sequence
  concept: db-inner
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Match on the key
  - Keep the matches
  - Drop the rest
  reference_answer: Match on the key → Keep the matches → Drop the rest
  difficulty: 2
  stage: apply
---

## Inner joins {#prediction}
<!-- locator: Inner joins -->
<!-- concept: db-inner -->
<!-- short -->

An AI says a join keeps every row. Which rows does an inner join keep?

### Try it
An AI says a join keeps every row. Which rows does an inner join keep?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-inner -->
<!-- short -->

An inner join keeps only rows that match on both sides. A row with no match is dropped.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-inner -->
<!-- short -->

**An AI says a join keeps every row. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Matches only. No match, no row.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
A player with no team. Do they appear?

## Inner joins {#read}
<!-- locator: Full text -->

**An AI says a join keeps every row. Which rows does an inner join keep?** An inner join keeps only rows that match on both sides. A row with no match is dropped.

1. Match on the key
2. Keep the matches
3. Drop the rest

**5 players, 4 with a team. How many survive an inner join?** The one with no team is dropped.

Matches only. No match, no row.

**What is dropped?** a row with no match

### Compare the outcomes
Every row was too many. Inner keeps the matches.

**Watch for this mistake.** An AI says a join keeps every row. Which step fails?

**Think back.** A player with no team. Do they appear?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
