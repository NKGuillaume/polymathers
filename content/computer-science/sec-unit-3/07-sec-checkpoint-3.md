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
  prompt: "The file name is hidden but the contents are plain. Is it encrypted?"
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
  prompt: "One bit of the message changed and the check still passed. What failed?"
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
  prompt: "The message crosses a network you do not control. What protects it?"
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
  prompt: "A key was copied. What should happen to the old key?"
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
  prompt: "Anyone can attach your name to a message. What is missing?"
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
  prompt: "A message arrived changed and was accepted. What check failed?"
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
