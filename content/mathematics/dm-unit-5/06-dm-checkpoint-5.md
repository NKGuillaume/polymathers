---
slug: dm-checkpoint-5
title: 'Checkpoint: Seating at a wedding'
objectives:
- Can you use the unit without the lesson name?
concepts:
- boolean-logic
- state-machines
- graph-colouring
- np-problems
exercises:
- key: field-01
  concept: boolean-logic
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A guest sits only if they replied and they are on the list. Reply is missing. Which value is the and?"
  options:
  - text: "False"
    correct: true
  - text: "True"
    note: That is the claim that fails.
  reference_answer: "False"
  difficulty: 2
- key: field-02
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The seating plan locks after the final count, and no event reopens it. What was missing?"
  options:
  - text: "An event that leaves the locked state"
    correct: true
  - text: "Another guest"
    note: That is the claim that fails.
  reference_answer: "An event that leaves the locked state"
  difficulty: 2
- key: field-03
  concept: graph-colouring
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two guests who cannot share a table are linked. Which assignment works?"
  options:
  - text: "Linked guests get different tables"
    correct: true
  - text: "Linked guests share a table"
    note: That is the claim that fails.
  reference_answer: "Linked guests get different tables"
  difficulty: 2
- key: field-04
  concept: np-problems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A proposed seating has no linked pair together. Which part is the check you keep?"
  options:
  - text: "Confirming the proposal has no clash"
    correct: true
  - text: "Proving no better seating exists"
    note: That is the claim that fails.
  reference_answer: "Confirming the proposal has no clash"
  difficulty: 2
---

## Seating at a wedding {#brief}
<!-- locator: Seating at a wedding -->
<!-- concept: boolean-logic -->
<!-- short -->

**Seating at a wedding**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
