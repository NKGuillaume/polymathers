---
slug: hcw-capstone
title: 'Capstone: Five tiny programs'
objectives:
- What does each program print?
- Which step decides it?
concepts:
- hcw-overflow
- hcw-call-stack
- hcw-pointers
exercises:
- key: field-01
  concept: hcw-overflow
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A byte holds 255 and the program adds 1. What is stored?"
  options:
  - text: "0"
    correct: true
  - text: "256"
    note: The extra bit has nowhere to go.
  reference_answer: "8 bits wrap to 0."
  difficulty: 3
- key: field-02
  concept: hcw-call-stack
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Main calls f, f calls g, and g returns. Where does g return to?"
  options:
  - text: "f"
    correct: true
  - text: "The start of main"
    note: A return goes to the caller.
  reference_answer: "The frame says who called."
  difficulty: 3
- key: field-03
  concept: hcw-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A program frees a block and then reads it. What can the read return?"
  options:
  - text: "Whatever is there now"
    correct: true
  - text: "The old value, guaranteed"
    note: Freed is not yours.
  reference_answer: "A freed pointer reads whatever is there now."
  difficulty: 3
---

## Five tiny programs {#brief}
<!-- locator: Five tiny programs -->
<!-- concept: hcw-overflow -->
<!-- short -->

Predict the output, then name the step that decides it.

## Before you start {#read}
<!-- locator: Full text -->

A fixed width wraps. A return goes to the caller. A freed pointer is not yours.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which program would you trace first, and what would change your prediction?
