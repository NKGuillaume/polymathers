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
  prompt: "A tram loop is 12 minutes. You arrive at minute 50. Which face of the loop are you on?"
  options:
  - text: "The remainder of 50 divided by 12"
    correct: true
  - text: "50 added to 12"
    note: "The face is the remainder."
  reference_answer: "The remainder of 50 divided by 12"
  difficulty: 2
- key: field-02
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two bells ring every 18 and every 12 minutes. Which procedure finds the longest stretch they share?"
  options:
  - text: "Replace the larger gap by the remainder until nothing is left"
    correct: true
  - text: "Add the two gaps"
    note: "The last nonzero remainder is the shared gap."
  reference_answer: "Replace the larger gap by the remainder until nothing is left"
  difficulty: 2
- key: field-03
  concept: modular-inverses
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A step of 5 on a 12-minute dial. Which fact says you can walk the step backward?"
  options:
  - text: "5 and 12 share no divisor except 1"
    correct: true
  - text: "5 is bigger than 1"
    note: "A shared factor blocks the undo."
  reference_answer: "5 and 12 share no divisor except 1"
  difficulty: 2
- key: field-04
  concept: fast-powers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A board needs 2 to the 16. Which path uses fewer multiplies?"
  options:
  - text: "Four squarings from 2"
    correct: true
  - text: "Sixteen separate multiplies by 2"
    note: "Squaring doubles the exponent."
  reference_answer: "Four squarings from 2"
  difficulty: 2
- key: field-05
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A sealed envelope should open for one office only. Which key closes the envelope?"
  options:
  - text: "The depot public key"
    correct: true
  - text: "The depot secret key"
    note: "The public key locks. The secret key unlocks."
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
