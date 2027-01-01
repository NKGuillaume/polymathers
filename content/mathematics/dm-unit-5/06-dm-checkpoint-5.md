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
  prompt: "A seat is given only when the reply arrived and the name is on the list. The reply never arrived. What is the and?"
  options:
  - text: "False"
    correct: true
  - text: "True"
    note: "And needs both parts."
  reference_answer: "False"
  difficulty: 2
- key: field-02
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The plan freezes after the headcount, and no button reopens it. What is missing from the machine?"
  options:
  - text: "A way out of the frozen state"
    correct: true
  - text: "Another guest name"
    note: "A state with no arrow out is a trap."
  reference_answer: "A way out of the frozen state"
  difficulty: 2
- key: field-03
  concept: graph-colouring
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A line joins two people who must not sit together. Which table plan is legal?"
  options:
  - text: "Joined guests sit at different tables"
    correct: true
  - text: "Joined guests share a table"
    note: "A line must join two colors."
  reference_answer: "Joined guests sit at different tables"
  difficulty: 2
- key: field-04
  concept: np-problems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Someone hands you a finished seating with no joined pair at one table. Which job stays yours?"
  options:
  - text: "Confirm the proposal has no clash"
    correct: true
  - text: "Prove no better seating exists"
    note: "Hand over the search. Keep the check."
  reference_answer: "Confirm the proposal has no clash"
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
