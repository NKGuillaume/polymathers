---
slug: sd-checkpoint-3
title: "Checkpoint: Unit 3"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- defining-errors-away
- pulling-complexity-down
- software-complexity
exercises:
- key: field-01
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Every caller handles the same retry. Where should the retry live?"
  reference_answer: "Inside the module"
  options:
  - text: "Inside the module"
    correct: true
  - text: "In every caller"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-02
  concept: defining-errors-away
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An operation can fail if the list is empty. A new definition returns an empty result instead. What happened?"
  reference_answer: "The error was defined away"
  options:
  - text: "The error was defined away"
    correct: true
  - text: "The error was documented"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-03
  concept: defining-errors-away
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A special case needs its own path in every caller. What is the design move?"
  reference_answer: "Make the special case ordinary"
  options:
  - text: "Make the special case ordinary"
    correct: true
  - text: "Add more special paths"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-04
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Most callers never change one option. What should it have?"
  reference_answer: "A safe default"
  options:
  - text: "A safe default"
    correct: true
  - text: "No default"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-05
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two places do the same thing with different names. What does that cost the reader?"
  reference_answer: "They must re-learn each place"
  options:
  - text: "They must re-learn each place"
    correct: true
  - text: "Nothing"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Every caller still retries the same failure after a change. Where should that retry move?"
  reference_answer: "Inside the module that owns the operation"
  options:
  - text: "Inside the module that owns the operation"
    correct: true
  - text: "Into a shared comment"
    note: "That does not hide the decision."
  difficulty: 2
---

## Checkpoint: Unit 3 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: defining-errors-away -->
<!-- short -->

A change touched several files. Which design move reduces the next change?

### Try it
A change touched several files. Which design move reduces the next change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: defining-errors-away -->
<!-- short -->

Hide the shared decision behind one interface so the next caller does not depend on it.

### A closer look

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: defining-errors-away -->
<!-- short -->

Which design hides more for the next caller?


## Checkpoint: Unit 3 {#read}
<!-- locator: Full text -->

Hide the shared decision. Prefer the design whose interface is smaller and whose callers stay simple.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which layer owns the decision?
