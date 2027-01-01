---
slug: net-checkpoint-4
title: "Checkpoint: A bank's website"
objectives:
- Can you use the unit without the lesson name?
concepts:
- net-tls
- net-certs
- net-layer-fail
- net-slow
exercises:
- key: field-01
  concept: net-tls
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A stranger shares the customer's Wi-Fi while the bank session is encrypted. What of the account page is visible to them?"
  options:
  - text: "Nothing of the page"
    correct: true
  - text: "The account number"
    note: "TLS hides the bytes."
  reference_answer: "Nothing of the page"
  difficulty: 2
- key: field-02
  concept: net-certs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Customers all see a warning starting at midnight, and the certificate's end date is that day. What ran out?"
  options:
  - text: "The certificate"
    correct: true
  - text: "The page"
    note: "Expiry is a trust failure."
  reference_answer: "The certificate"
  difficulty: 2
- key: field-03
  concept: net-layer-fail
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Typing the bank's numeric address works. Typing its name does not. Which step failed?"
  options:
  - text: "The name lookup"
    correct: true
  - text: "The server"
    note: "By number skips the name."
  reference_answer: "The name lookup"
  difficulty: 2
- key: field-04
  concept: net-slow
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Timing shows two seconds before an address is known and none after. Where is the page waiting?"
  options:
  - text: "The lookup"
    correct: true
  - text: "The server"
    note: "Time the hops."
  reference_answer: "The lookup"
  difficulty: 2
---

## A bank's website {#brief}
<!-- locator: A bank's website -->
<!-- concept: net-tls -->
<!-- short -->

**A bank's website**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
