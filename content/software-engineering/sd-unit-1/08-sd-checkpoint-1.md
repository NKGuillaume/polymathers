---
slug: sd-checkpoint-1
title: "Checkpoint: Unit 1"
objectives:
- Can you use the unit without the lesson name?
concepts:
- software-complexity
- deep-modules
- information-hiding
- strategic-programming
- interfaces
- change-amplification
exercises:
- key: field-01
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A pricing rule appears in the checkout, the receipt, and the refund path. What makes a change to that rule hard?"
  reference_answer: "It lives in three places"
  options:
  - text: "It lives in three places"
    correct: true
  - text: "The files are long"
    note: "That does not address the decision."
  difficulty: 2
- key: field-02
  concept: deep-modules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A parser exposes one method and hides a grammar. How much of the grammar must a caller know?"
  reference_answer: "None"
  options:
  - text: "None"
    correct: true
  - text: "All of it"
    note: "That does not address the decision."
  difficulty: 2
- key: field-03
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Callers switch on a storage enum the module exports. What leaked?"
  reference_answer: "The storage decision"
  options:
  - text: "The storage decision"
    correct: true
  - text: "The module name"
    note: "That does not address the decision."
  difficulty: 2
- key: field-04
  concept: strategic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A feature will change every sprint and the decision is copied in three modules. What did the quick fix skip?"
  reference_answer: "Putting the decision in one place"
  options:
  - text: "Putting the decision in one place"
    correct: true
  - text: "Shipping the feature"
    note: "That does not address the decision."
  difficulty: 2
- key: field-05
  concept: interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An interface lists twenty methods and callers use three. What is larger than the job?"
  reference_answer: "The interface"
  options:
  - text: "The interface"
    correct: true
  - text: "The implementation"
    note: "That does not address the decision."
  difficulty: 2
- key: field-06
  concept: change-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Adding one order status required edits in six services. What was copied?"
  reference_answer: "The status decision"
  options:
  - text: "The status decision"
    correct: true
  - text: "The service name"
    note: "That does not address the decision."
  difficulty: 2
---

## Checkpoint: Unit 1 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: software-complexity -->
<!-- short -->

A change is harder than it should be. Which decision is in the wrong place?

### Try it
A change is harder than it should be. Which decision is in the wrong place?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: software-complexity -->
<!-- short -->

Name the decision, count the places it lives, and move it to the place that should own it.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: software-complexity -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 1 {#read}
<!-- locator: Full text -->

A decision in one place needs one edit. A decision in many places needs many.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about where this decision belongs?
