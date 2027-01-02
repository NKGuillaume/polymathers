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
  prompt: "A pharmacy keeps prescription records. What would an attacker want from that store?"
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
  prompt: "A partner system sends orders with no shared secret. What should your side refuse to believe?"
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
  prompt: "One visitor wants the mailing list, another wants the checkout to stop. Do they want the same thing?"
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
  prompt: "A nightly summary job can also wipe user accounts. Which ability is beyond the summary?"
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
  prompt: "The role service is unreachable. Should a funds transfer still complete?"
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
  prompt: "An entry notes that a download finished. Did that entry block the download?"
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
  prompt: "A transfer completed and a note was written afterward. What was missing before the transfer?"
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
