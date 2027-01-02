---
slug: hcw-checkpoint-2
title: 'Checkpoint: An elevator controller'
objectives:
- Can you use the unit without the lesson name?
concepts:
- hcw-gates
- hcw-combining-gates
- hcw-memory-cells
- hcw-fetch-decode
- hcw-assembly
- hcw-pipeline
exercises:
- key: field-01
  concept: hcw-gates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The doors open only if the car is level and the button is pressed. Which gate is that?"
  options:
  - text: "AND"
    correct: true
  - text: "OR"
    note: "AND needs both."
  reference_answer: "AND"
  difficulty: 2
- key: field-02
  concept: hcw-combining-gates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A buzzer fires only when the door sensor and the floor sensor differ. Which parts can build that rule?"
  options:
  - text: "AND, OR and NOT"
    correct: true
  - text: "A gate that must be invented"
    note: "The three gates cover every rule."
  reference_answer: "AND, OR and NOT"
  difficulty: 2
- key: field-03
  concept: hcw-memory-cells
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The displayed floor must not change while the button line chatters. Which signal has to stay still?"
  options:
  - text: "The clock"
    correct: true
  - text: "The input"
    note: "No clock, no store."
  reference_answer: "The clock"
  difficulty: 2
- key: field-04
  concept: hcw-fetch-decode
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The chip is about to add one to the floor. Which step of the cycle picks up that instruction?"
  options:
  - text: "Fetch"
    correct: true
  - text: "Execute first"
    note: "Fetch comes first."
  reference_answer: "Fetch"
  difficulty: 2
- key: field-05
  concept: hcw-assembly
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The elevator listing uses the mnemonic for add. Which form reaches the processor?"
  options:
  - text: "The machine bits behind the mnemonic"
    correct: true
  - text: "The letters A D D"
    note: "The processor runs the bits."
  reference_answer: "The machine bits behind the mnemonic"
  difficulty: 2
- key: field-06
  concept: hcw-pipeline
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The cabin’s chip reads a command, decodes it and carries it out, one tick for each part, and it never
    lets a part stand idle. After how many ticks has it carried out 10 commands that don’t depend on each other?
  reference_answer: 'The first needs 3, and after that one finishes at each tick: 3 + 9 = 12.'
  difficulty: 3
  answer: 12
  tolerance: 0
  unit: ticks
---

## An elevator controller {#brief}
<!-- locator: An elevator controller -->
<!-- concept: hcw-gates -->
<!-- short -->

**An elevator controller**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
