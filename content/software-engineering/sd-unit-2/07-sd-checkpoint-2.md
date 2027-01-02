---
slug: sd-checkpoint-2
title: "Checkpoint: Unit 2"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- general-purpose-interfaces
- layers-of-abstraction
exercises:
- key: field-01
  concept: layers-of-abstraction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A layer only forwards its arguments. What does it hide?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "The storage format"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-02
  concept: general-purpose-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The interface works for one caller and breaks for the second. What was it shaped for?"
  reference_answer: "One caller"
  options:
  - text: "One caller"
    correct: true
  - text: "The task"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-03
  concept: layers-of-abstraction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A higher layer checks a lower-layer error code. What leaked up?"
  reference_answer: "A lower-layer detail"
  options:
  - text: "A lower-layer detail"
    correct: true
  - text: "The module name"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-04
  concept: layers-of-abstraction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A method only calls the one below it with the same arguments. What is the move?"
  reference_answer: "Remove it or make it hide something"
  options:
  - text: "Remove it or make it hide something"
    correct: true
  - text: "Add another forwarder"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-05
  concept: general-purpose-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The caller must know three internal steps to finish the task. What is missing?"
  reference_answer: "An abstraction that hides those steps"
  options:
  - text: "An abstraction that hides those steps"
    correct: true
  - text: "More documentation"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A layer only forwarded arguments and a change still touched four files. What do you look for?"
  reference_answer: "The decision the layer failed to hide"
  options:
  - text: "The decision the layer failed to hide"
    correct: true
  - text: "More forwarding methods"
    note: "That does not hide the decision."
  difficulty: 2
---

## Checkpoint: Unit 2 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

A change touched several files. Which design move reduces the next change?

### Try it
A change touched several files. Which design move reduces the next change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

Hide the shared decision behind one interface so the next caller does not depend on it.

### A closer look

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

Which design hides more for the next caller?


## Checkpoint: Unit 2 {#read}
<!-- locator: Full text -->

Hide the shared decision. Prefer the design whose interface is smaller and whose callers stay simple.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which layer owns the decision?
