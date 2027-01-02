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
  prompt: "A search box value is concatenated into a database command. What can a visitor change?"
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
  prompt: "A product review includes a tag that the browser executes. What should have happened to that review before it was shown?"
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
  prompt: "A different website submits a form that uses the member's existing login. What origin check is missing?"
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
  prompt: "One client can open a million connections. What limit is absent?"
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
  prompt: "A dependency your service loads has a public patch for a flaw. The service still loads the old version. What should change before the next deploy?"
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
  prompt: "A filename from a form was inserted into a shell line and the shell ran extra commands. What did the form value become?"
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
