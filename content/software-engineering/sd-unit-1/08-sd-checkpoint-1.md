---
slug: sd-checkpoint-1
title: "Checkpoint: Unit 1"
objectives:
- Can you use the unit without the lesson name?
concepts:
- deep-modules
- information-hiding
- software-complexity
exercises:
- key: field-01
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A one-line change forced edits in five files. What is the symptom?"
  reference_answer: "Change amplification"
  options:
  - text: "Change amplification"
    correct: true
  - text: "Too many comments"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-02
  concept: deep-modules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two modules both work. One has a small interface and hides a lot of work. Which is deeper?"
  reference_answer: "The one that hides more work"
  options:
  - text: "The one that hides more work"
    correct: true
  - text: "The one with more methods"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-03
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Callers must know the storage format to use the module. What leaked?"
  reference_answer: "A design decision"
  options:
  - text: "A design decision"
    correct: true
  - text: "The module name"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-04
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A quick fix solves today and leaves the same decision in three places. What did it skip?"
  reference_answer: "Reducing future complexity"
  options:
  - text: "Reducing future complexity"
    correct: true
  - text: "Adding a test"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-05
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The interface lists every internal field. What should change?"
  reference_answer: "Hide the fields and show the promise"
  options:
  - text: "Hide the fields and show the promise"
    correct: true
  - text: "Add more fields"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-06
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "After the fix, one decision lives in one place. How many files does the next change touch?"
  reference_answer: "One"
  options:
  - text: "One"
    correct: true
  - text: "Five"
    note: "That does not hide the decision."
  difficulty: 2
---

## Checkpoint: Unit 1 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: deep-modules -->
<!-- short -->

A change touched several files. Which design move reduces the next change?

### Try it
A change touched several files. Which design move reduces the next change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: deep-modules -->
<!-- short -->

Hide the shared decision behind one interface so the next caller does not depend on it.

### A closer look

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: deep-modules -->
<!-- short -->

Which design hides more for the next caller?


## Checkpoint: Unit 1 {#read}
<!-- locator: Full text -->

Hide the shared decision. Prefer the design whose interface is smaller and whose callers stay simple.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which layer owns the decision?
