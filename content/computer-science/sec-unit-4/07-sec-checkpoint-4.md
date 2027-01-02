---
slug: sec-checkpoint-4
title: "Checkpoint: Unit 4"
objectives:
- Can you use the unit without the lesson name?
concepts:
- authorization
- availability
- injection
- security-assets
exercises:
- key: field-01
  concept: injection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "User input is placed into a command. What can the attacker do?"
  reference_answer: "Write the command"
  options:
  - text: "Write the command"
    correct: true
  - text: "Only fill a form"
    note: "That does not stop the action."
  difficulty: 2
- key: field-02
  concept: injection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A page includes what the user typed, and it runs. What was missing?"
  reference_answer: "Escaping"
  options:
  - text: "Escaping"
    correct: true
  - text: "A longer page"
    note: "That does not stop the action."
  difficulty: 2
- key: field-03
  concept: authorization
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Another site sends a request using the user's login. What was missing?"
  reference_answer: "A check that the request came from your page"
  options:
  - text: "A check that the request came from your page"
    correct: true
  - text: "A new password"
    note: "That does not stop the action."
  difficulty: 2
- key: field-04
  concept: availability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "One caller can start unlimited work. What is missing?"
  reference_answer: "A bound"
  options:
  - text: "A bound"
    correct: true
  - text: "More servers only"
    note: "That does not stop the action."
  difficulty: 2
- key: field-05
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A known flaw has a public fix. What is the move?"
  reference_answer: "Update or isolate"
  options:
  - text: "Update or isolate"
    correct: true
  - text: "Wait"
    note: "That does not stop the action."
  difficulty: 2
- key: field-inc
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "User input became a command. What was treated as instructions?"
  reference_answer: "The input"
  options:
  - text: "The input"
    correct: true
  - text: "The page title"
    note: "That does not stop the action."
  difficulty: 2
---

## Checkpoint: Unit 4 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: authorization -->
<!-- short -->

A request arrives and something looks wrong. Which check runs first?

### Try it
A request arrives and something looks wrong. Which check runs first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authorization -->
<!-- short -->

Name the asset, name the attacker, and run the check before the action.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: authorization -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 4 {#read}
<!-- locator: Full text -->

Run the check before the action. A log is not a check.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which check belongs first?
