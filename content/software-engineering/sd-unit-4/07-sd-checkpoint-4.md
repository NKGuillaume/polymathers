---
slug: sd-checkpoint-4
title: "Checkpoint: Unit 4"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- design-it-twice
- precise-names
- useful-comments
exercises:
- key: field-01
  concept: design-it-twice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The first design works. What does writing a second one reveal?"
  reference_answer: "The trade-offs"
  options:
  - text: "The trade-offs"
    correct: true
  - text: "That the first was perfect"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-02
  concept: precise-names
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A variable is named data. What does the name fail to tell the reader?"
  reference_answer: "What it is for"
  options:
  - text: "What it is for"
    correct: true
  - text: "Its type"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-03
  concept: useful-comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A comment restates the next line of code. What does it add?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "The invariant"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-04
  concept: design-it-twice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A common path does something the reader would not expect. What is that?"
  reference_answer: "A design bug"
  options:
  - text: "A design bug"
    correct: true
  - text: "A feature"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-05
  concept: useful-comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The name and structure already say what the code does. What is a comment here?"
  reference_answer: "Noise that may become a lie"
  options:
  - text: "Noise that may become a lie"
    correct: true
  - text: "Required"
    note: "That does not hide the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two designs both work, and a later change touched three names. What does the second design need to hide?"
  reference_answer: "The decision the names still expose"
  options:
  - text: "The decision the names still expose"
    correct: true
  - text: "Nothing, names are free"
    note: "That does not hide the decision."
  difficulty: 2
---

## Checkpoint: Unit 4 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: design-it-twice -->
<!-- short -->

A change touched several files. Which design move reduces the next change?

### Try it
A change touched several files. Which design move reduces the next change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: design-it-twice -->
<!-- short -->

Hide the shared decision behind one interface so the next caller does not depend on it.

### A closer look

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: design-it-twice -->
<!-- short -->

Which design hides more for the next caller?


## Checkpoint: Unit 4 {#read}
<!-- locator: Full text -->

Hide the shared decision. Prefer the design whose interface is smaller and whose callers stay simple.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which layer owns the decision?
