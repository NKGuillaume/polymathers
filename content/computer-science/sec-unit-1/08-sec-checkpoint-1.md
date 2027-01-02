---
slug: sec-checkpoint-1
title: "Checkpoint: Unit 1"
objectives:
- Can you use the unit without the lesson name?
concepts:
- fail-closed
- least-privilege
- security-assets
- trust-boundaries
exercises:
- key: field-01
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A file holds customer names. What is the asset?"
  reference_answer: "The names"
  options:
  - text: "The names"
    correct: true
  - text: "The file icon"
    note: "That does not stop the action."
  difficulty: 2
- key: field-02
  concept: trust-boundaries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A service trusts every request from inside the building. Where is the boundary?"
  reference_answer: "Missing"
  options:
  - text: "Missing"
    correct: true
  - text: "At the front door only"
    note: "That does not stop the action."
  difficulty: 2
- key: field-03
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "One attacker wants to read, another wants to change. Same goal?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not stop the action."
  difficulty: 2
- key: field-04
  concept: least-privilege
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A report job can also delete accounts. What is extra?"
  reference_answer: "The delete right"
  options:
  - text: "The delete right"
    correct: true
  - text: "The report right"
    note: "That does not stop the action."
  difficulty: 2
- key: field-05
  concept: fail-closed
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The check service is down. What should the action do?"
  reference_answer: "Not run"
  options:
  - text: "Not run"
    correct: true
  - text: "Run and log"
    note: "That does not stop the action."
  difficulty: 2
- key: field-06
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A log line says the action happened. Did the log stop it?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not stop the action."
  difficulty: 2
- key: field-inc
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A check was skipped and the action ran. What should have happened first?"
  reference_answer: "The check"
  options:
  - text: "The check"
    correct: true
  - text: "The log"
    note: "That does not stop the action."
  difficulty: 2
---

## Checkpoint: Unit 1 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: fail-closed -->
<!-- short -->

A request arrives and something looks wrong. Which check runs first?

### Try it
A request arrives and something looks wrong. Which check runs first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: fail-closed -->
<!-- short -->

Name the asset, name the attacker, and run the check before the action.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: fail-closed -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 1 {#read}
<!-- locator: Full text -->

Run the check before the action. A log is not a check.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which check belongs first?
