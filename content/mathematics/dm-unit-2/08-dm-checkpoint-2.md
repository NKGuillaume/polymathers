---
slug: dm-checkpoint-2
title: 'Checkpoint: A bus timetable'
objectives:
- Can you use the unit without the lesson name?
concepts:
- modular-arithmetic
- euclids-algorithm
- modular-inverses
- fast-powers
- public-key-encryption
exercises:
- key: field-01
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Buses leave every 12 minutes. A clock reads 50 minutes. Which slot is that?"
  options:
  - text: "50 modulo 12"
    correct: true
  - text: "50 plus 12"
    note: That is the claim that fails.
  reference_answer: "50 modulo 12"
  difficulty: 2
- key: field-02
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two routes repeat every 18 and 12 minutes. Which loop finds the shared interval?"
  options:
  - text: "Replace the larger by the remainder until 0"
    correct: true
  - text: "Add the two intervals"
    note: That is the claim that fails.
  reference_answer: "Replace the larger by the remainder until 0"
  difficulty: 2
- key: field-03
  concept: modular-inverses
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A step of 5 minutes on a 12-minute clock. Which fact says the step can be undone?"
  options:
  - text: "5 shares no divisor with 12 other than 1"
    correct: true
  - text: "5 is larger than 1"
    note: That is the claim that fails.
  reference_answer: "5 shares no divisor with 12 other than 1"
  difficulty: 2
- key: field-04
  concept: fast-powers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A display raises 2 to the 16 to estimate seats. Which path is shorter?"
  options:
  - text: "A chain of squares"
    correct: true
  - text: "Sixteen separate multiplies"
    note: That is the claim that fails.
  reference_answer: "A chain of squares"
  difficulty: 2
- key: field-05
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A depot must read the Sunday roster and nobody else should. Which key wraps the roster?"
  options:
  - text: "The depot public key"
    correct: true
  - text: "The depot secret key"
    note: That is the claim that fails.
  reference_answer: "The depot public key"
  difficulty: 2
---

## A bus timetable {#brief}
<!-- locator: A bus timetable -->
<!-- concept: modular-arithmetic -->
<!-- short -->

**A bus timetable**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
