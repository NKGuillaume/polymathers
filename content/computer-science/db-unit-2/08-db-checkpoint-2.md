---
slug: db-checkpoint-2
title: "Checkpoint: A sports league"
objectives:
- Can you use the unit without the lesson name?
concepts:
- db-sql
- db-inner
- db-left
- db-group
- db-double
- db-window
exercises:
- key: field-01
  concept: db-sql
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A standings page should show only the roster of the home side. What does the WHERE clause have to name?"
  options:
  - text: "The team"
    correct: true
  - text: "The whole table"
    note: "The filter is the cut."
  reference_answer: "The team"
  difficulty: 2
- key: field-02
  concept: db-inner
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An unattached athlete has no club id. Does an inner join to clubs keep that athlete?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "No match, no row."
  reference_answer: "No"
  difficulty: 2
- key: field-03
  concept: db-left
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The report must list every athlete, even those with a blank club. Which join keeps them?"
  options:
  - text: "Left, with players on the left"
    correct: true
  - text: "Inner"
    note: "Left keeps every left row."
  reference_answer: "Left, with players on the left"
  difficulty: 2
- key: field-04
  concept: db-group
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You have one row per athlete and want a total per club. What collapses the athlete rows?"
  options:
  - text: "Grouping by team"
    correct: true
  - text: "A filter"
    note: "Grouping collapses."
  reference_answer: "Grouping by team"
  difficulty: 2
- key: field-05
  concept: db-double
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A player has two enrollments and a count of the join says 2. What was counted?"
  options:
  - text: "Joined rows"
    correct: true
  - text: "Distinct players"
    note: "A join can multiply."
  reference_answer: "Joined rows"
  difficulty: 2
- key: field-06
  concept: db-window
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You want every athlete's own row and a rank beside it. What computes the rank without collapsing?"
  options:
  - text: "A window"
    correct: true
  - text: "A group"
    note: "A window does not collapse."
  reference_answer: "A window"
  difficulty: 2
---

## A sports league {#brief}
<!-- locator: A sports league -->
<!-- concept: db-sql -->
<!-- short -->

**A sports league**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
