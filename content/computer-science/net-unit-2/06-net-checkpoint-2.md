---
slug: net-checkpoint-2
title: "Checkpoint: An online game"
objectives:
- Can you use the unit without the lesson name?
concepts:
- net-tcp-udp
- net-handshake
- net-ack
- net-latency
exercises:
- key: field-01
  concept: net-tcp-udp
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A racing game can discard a late position update and only wants the latest one. Which transport matches?"
  options:
  - text: "UDP"
    correct: true
  - text: "TCP"
    note: "UDP does not wait or resend."
  reference_answer: "UDP"
  difficulty: 2
- key: field-02
  concept: net-handshake
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A matchmaking server never receives the third step. Is the match open?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The third step is the confirm."
  reference_answer: "No"
  difficulty: 2
- key: field-03
  concept: net-ack
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A move is sent and no acknowledgment comes back. What should the sender do?"
  options:
  - text: "Send it again"
    correct: true
  - text: "Assume it landed"
    note: "Silence is not arrival."
  reference_answer: "Send it again"
  difficulty: 2
- key: field-04
  concept: net-latency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Home is smooth and a cafe is a second behind on every action. What grew?"
  options:
  - text: "The wait"
    correct: true
  - text: "The game itself"
    note: "The path added wait."
  reference_answer: "The wait"
  difficulty: 2
---

## An online game {#brief}
<!-- locator: An online game -->
<!-- concept: net-tcp-udp -->
<!-- short -->

**An online game**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
