---
slug: db-checkpoint-4
title: "Checkpoint: Concert tickets"
objectives:
- Can you use the unit without the lesson name?
concepts:
- db-txn
- db-isolation
- db-levels
- db-wal
- db-migrate
exercises:
- key: field-01
  concept: db-txn
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Reserving a chair and charging the card are one unit. The charge is declined. What is left in the database?"
  options:
  - text: "Nothing"
    correct: true
  - text: "The seat taken"
    note: "All or nothing."
  reference_answer: "Nothing"
  difficulty: 2
- key: field-02
  concept: db-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two browsers both see a single remaining chair and both save zero. What does the row hold, and what was lost?"
  options:
  - text: "Zero, and one sale vanished"
    correct: true
  - text: "Minus one"
    note: "One write overwrote the other."
  reference_answer: "Zero, and one sale vanished"
  difficulty: 2
- key: field-03
  concept: db-levels
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A venue cannot bear two sales of one chair. Which isolation choice matches that?"
  options:
  - text: "One that forbids lost updates"
    correct: true
  - text: "The loosest"
    note: "Loose allows a vanished write."
  reference_answer: "One that forbids lost updates"
  difficulty: 2
- key: field-04
  concept: db-wal
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The sale reached the log, then the machine died before the pages were updated. Can the sale be rebuilt?"
  options:
  - text: "Yes, from the log"
    correct: true
  - text: "No"
    note: "The log was written first."
  reference_answer: "Yes, from the log"
  difficulty: 2
- key: field-05
  concept: db-migrate
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A new column for the row letter is added overnight. Which existing rows have to survive the change?"
  options:
  - text: "Every existing ticket row"
    correct: true
  - text: "None"
    note: "A migration keeps the rows."
  reference_answer: "Every existing ticket row"
  difficulty: 2
---

## Concert tickets {#brief}
<!-- locator: Concert tickets -->
<!-- concept: db-txn -->
<!-- short -->

**Concert tickets**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
