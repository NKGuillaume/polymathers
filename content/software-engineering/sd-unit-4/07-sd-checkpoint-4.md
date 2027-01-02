---
slug: sd-checkpoint-4
title: "Checkpoint: Unit 4"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- design-twice
- names
- comments
- obvious-code
exercises:
- key: field-01
  concept: design-twice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You sketched one design and started building. What was skipped?"
  reference_answer: "A second design to compare"
  options:
  - text: "A second design to compare"
    correct: true
  - text: "More features"
    note: "That does not address the decision."
  difficulty: 2
- key: field-02
  concept: names
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A variable named tmp holds the unpaid balance. What does the name fail to say?"
  reference_answer: "What the value is"
  options:
  - text: "What the value is"
    correct: true
  - text: "How it is stored"
    note: "That does not address the decision."
  difficulty: 2
- key: field-03
  concept: comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A comment repeats the line below it. What fact does the comment add?"
  reference_answer: "None"
  options:
  - text: "None"
    correct: true
  - text: "The why"
    note: "That does not address the decision."
  difficulty: 2
- key: field-04
  concept: obvious-code
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A price rule is three nested conditions on one line. What must a reviewer reconstruct?"
  reference_answer: "The rule"
  options:
  - text: "The rule"
    correct: true
  - text: "The line length"
    note: "That does not address the decision."
  difficulty: 2
- key: field-05
  concept: comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You chose a timeout for a reason that is not in the code. When should that reason be written?"
  reference_answer: "When you choose it"
  options:
  - text: "When you choose it"
    correct: true
  - text: "At the end of the project"
    note: "That does not address the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Callers depended on the order of fields in a private structure and a reorder broke them. What decision had leaked?"
  reference_answer: "The reviewer had to reconstruct the rule"
  options:
  - text: "The reviewer had to reconstruct the rule"
    correct: true
  - text: "The file had too many comments"
    note: "That does not address the decision."
  difficulty: 2
---

## Checkpoint: Unit 4 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: design-twice -->
<!-- short -->

A change is harder than it should be. Which decision is in the wrong place?

### Try it
A change is harder than it should be. Which decision is in the wrong place?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: design-twice -->
<!-- short -->

Name the decision, count the places it lives, and move it to the place that should own it.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: design-twice -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 4 {#read}
<!-- locator: Full text -->

A decision in one place needs one edit. A decision in many places needs many.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about where this decision belongs?
