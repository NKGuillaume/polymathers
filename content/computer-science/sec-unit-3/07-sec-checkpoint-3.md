---
slug: sec-checkpoint-3
title: "Checkpoint: Unit 3"
objectives:
- Can you use the unit without the lesson name?
concepts:
- security-assets
- encryption
- integrity
- secrets
exercises:
- key: field-01
  concept: encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A spreadsheet's title is hidden. Can someone without a key still read the cells?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not stop the action."
  difficulty: 2
- key: field-02
  concept: integrity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "One character in a payment message was altered and the check passed. What should have happened?"
  reference_answer: "The integrity check"
  options:
  - text: "The integrity check"
    correct: true
  - text: "Nothing"
    note: "That does not stop the action."
  difficulty: 2
- key: field-03
  concept: encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A receipt travels across a public wifi network with no protection. What should have wrapped the receipt before it left?"
  reference_answer: "Encryption on the path"
  options:
  - text: "Encryption on the path"
    correct: true
  - text: "The network itself"
    note: "That does not stop the action."
  difficulty: 2
- key: field-04
  concept: secrets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An API key was copied last week. What should be true of that key today?"
  reference_answer: "It should stop working"
  options:
  - text: "It should stop working"
    correct: true
  - text: "It should stay forever"
    note: "That does not stop the action."
  difficulty: 2
- key: field-05
  concept: integrity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A note claims to be from the billing system but has no signature. Should you act on it?"
  reference_answer: "A signature check"
  options:
  - text: "A signature check"
    correct: true
  - text: "A longer name"
    note: "That does not stop the action."
  difficulty: 2
- key: field-inc
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A shipped update arrived with one byte different and was applied. What check failed to run?"
  reference_answer: "The integrity check"
  options:
  - text: "The integrity check"
    correct: true
  - text: "The length check only"
    note: "That does not stop the action."
  difficulty: 2
---

## Checkpoint: Unit 3 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: encryption -->
<!-- short -->

A request arrives and something looks wrong. Which check runs first?

### Try it
A request arrives and something looks wrong. Which check runs first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: encryption -->
<!-- short -->

Name the asset, name the attacker, and run the check before the action.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: encryption -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 3 {#read}
<!-- locator: Full text -->

Run the check before the action. A log is not a check.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which check belongs first?
