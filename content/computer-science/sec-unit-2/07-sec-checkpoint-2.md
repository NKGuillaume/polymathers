---
slug: sec-checkpoint-2
title: "Checkpoint: Unit 2"
objectives:
- Can you use the unit without the lesson name?
concepts:
- security-assets
- authentication
- authorization
- secrets
exercises:
- key: field-01
  concept: authentication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A visitor types an email and nothing else. Should a session start?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not stop the action."
  difficulty: 2
- key: field-02
  concept: authorization
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A signed-in member asks to edit another member's profile. What check is still needed?"
  reference_answer: "An authorization check"
  options:
  - text: "An authorization check"
    correct: true
  - text: "Another login"
    note: "That does not stop the action."
  difficulty: 2
- key: field-03
  concept: authentication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A login token from two years ago is presented. Should it still open the account?"
  reference_answer: "It should expire"
  options:
  - text: "It should expire"
    correct: true
  - text: "Nothing"
    note: "That does not stop the action."
  difficulty: 2
- key: field-04
  concept: secrets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Ten engineers can clone the repository. The connection string is in a config file there. Who among them can see the connection string?"
  reference_answer: "Anyone with the code"
  options:
  - text: "Anyone with the code"
    correct: true
  - text: "Only the server"
    note: "That does not stop the action."
  difficulty: 2
- key: field-05
  concept: secrets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A password file was copied. What should that file have contained instead of the password?"
  reference_answer: "A slow hash"
  options:
  - text: "A slow hash"
    correct: true
  - text: "The password"
    note: "That does not stop the action."
  difficulty: 2
- key: field-inc
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An operations team can read the application logs. A signing key was written into one of those lines. Who on that team can now use the key?"
  reference_answer: "Anyone with log access"
  options:
  - text: "Anyone with log access"
    correct: true
  - text: "Only the user"
    note: "That does not stop the action."
  difficulty: 2
---

## Checkpoint: Unit 2 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: authentication -->
<!-- short -->

A request arrives and something looks wrong. Which check runs first?

### Try it
A request arrives and something looks wrong. Which check runs first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authentication -->
<!-- short -->

Name the asset, name the attacker, and run the check before the action.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: authentication -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 2 {#read}
<!-- locator: Full text -->

Run the check before the action. A log is not a check.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about which check belongs first?
