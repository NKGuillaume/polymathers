---
slug: hcw-checkpoint-1
title: 'Checkpoint: A fitness tracker'
objectives:
- Can you use the unit without the lesson name?
concepts:
- hcw-bits
- hcw-binary
- hcw-twos-complement
- hcw-overflow
- hcw-floating-point
- hcw-text
exercises:
- key: field-01
  concept: hcw-bits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A wristband keeps today's steps in a single byte. How many distinct totals fit?"
  options:
  - text: "256"
    correct: true
  - text: "10"
    note: "A byte is 8 bits."
  reference_answer: "256"
  difficulty: 2
- key: field-02
  concept: hcw-binary
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A heart-rate field shows binary 1010. What is that in decimal?"
  options:
  - text: "10"
    correct: true
  - text: "1010"
    note: "8 plus 2 is 10."
  reference_answer: "10"
  difficulty: 2
- key: field-03
  concept: hcw-twos-complement
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A temperature of negative 1 is stored in 4 bits. What do the bits look like?"
  options:
  - text: "1111"
    correct: true
  - text: "0001"
    note: "Flip and add one."
  reference_answer: "1111"
  difficulty: 2
- key: field-04
  concept: hcw-overflow
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A calorie counter is 255 in one byte and gains 1. What is stored?"
  options:
  - text: "0"
    correct: true
  - text: "256"
    note: "The extra bit has nowhere to go."
  reference_answer: "0"
  difficulty: 2
- key: field-05
  concept: hcw-floating-point
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Distance adds 0.1 three times. Is the stored total exactly 0.3?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "0.1 is not exact in binary."
  reference_answer: "No"
  difficulty: 2
- key: field-06
  concept: hcw-text
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A profile label is four letters plus a flag emoji. Which length is the stored size?"
  options:
  - text: "More than 5"
    correct: true
  - text: "Exactly 5"
    note: "The emoji takes more than one byte."
  reference_answer: "More than 5"
  difficulty: 2
---

## A fitness tracker {#brief}
<!-- locator: A fitness tracker -->
<!-- concept: hcw-bits -->
<!-- short -->

**A fitness tracker**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
