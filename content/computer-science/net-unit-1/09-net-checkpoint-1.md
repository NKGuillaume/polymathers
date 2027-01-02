---
slug: net-checkpoint-1
title: "Checkpoint: A video call"
objectives:
- Can you use the unit without the lesson name?
concepts:
- net-request
- net-layers
- net-ip
- net-routing
- net-ports
- net-dns
- net-dns-cache
exercises:
- key: field-01
  concept: net-request
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A call button does nothing. You can open the same service by its number. Which step failed?"
  options:
  - text: "The name lookup"
    correct: true
  - text: "The reply layout"
    note: "By number skips the lookup."
  reference_answer: "The name lookup"
  difficulty: 2
- key: field-02
  concept: net-layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Sound comes through and the meeting title on screen is someone else's. Which layer owns that title?"
  options:
  - text: "The naming layer"
    correct: true
  - text: "The delivery layer"
    note: "Delivery already worked."
  reference_answer: "The naming layer"
  difficulty: 2
- key: field-03
  concept: net-ip
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two participants share one office router. What does each address name?"
  options:
  - text: "A machine"
    correct: true
  - text: "The call itself"
    note: "An address names a machine."
  reference_answer: "A machine"
  difficulty: 2
- key: field-04
  concept: net-routing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The call crosses three networks and the middle one has no closer neighbor. What happens?"
  options:
  - text: "The packets stop there"
    correct: true
  - text: "They arrive anyway"
    note: "No next hop, no progress."
  reference_answer: "The packets stop there"
  difficulty: 2
- key: field-05
  concept: net-ports
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A laptop runs a call and a browser at the same address. What distinguishes the two programs?"
  options:
  - text: "The port"
    correct: true
  - text: "The address"
    note: "The address is shared."
  reference_answer: "The port"
  difficulty: 2
- key: field-06
  concept: net-dns
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Dialing the numeric address connects. Dialing the meeting name does not. Which step is broken?"
  options:
  - text: "DNS"
    correct: true
  - text: "The server"
    note: "By number skips DNS."
  reference_answer: "DNS"
  difficulty: 2
- key: field-07
  concept: net-dns-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The call service moved an hour ago. Your laptop still dials the old place. What are you using?"
  options:
  - text: "A cached answer that has not expired"
    correct: true
  - text: "The new record"
    note: "A cache lives until it expires."
  reference_answer: "A cached answer that has not expired"
  difficulty: 2
---

## A video call {#brief}
<!-- locator: A video call -->
<!-- concept: net-request -->
<!-- short -->

**A video call**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
