---
slug: pr-checkpoint-5
title: 'Checkpoint: A vending machine'
objectives:
- Can you use the unit without the lesson name?
concepts:
- loop-invariant
- invariant-proof
- termination
- halting-problem
exercises:
- key: field-01
  concept: loop-invariant
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The machine claims the change due is right. The claim dies on the second coin. Is it an invariant?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "An invariant must survive every pass."
  reference_answer: "No"
  difficulty: 2
- key: field-02
  concept: invariant-proof
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Change-due holds throughout and never mentions the coins returned. Which piece is missing?"
  options:
  - text: "The link to the goal"
    correct: true
  - text: "The start"
    note: "The invariant must imply the goal."
  reference_answer: "The link to the goal"
  difficulty: 2
- key: field-03
  concept: termination
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The hopper count falls by one coin on each turn, starting at 6. Must the turn end?"
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "A shrinking whole number stops."
  reference_answer: "Yes"
  difficulty: 2
- key: field-04
  concept: halting-problem
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A brochure promises to say, for every firmware image, whether its loop finishes. What is being promised?"
  options:
  - text: "A decider, which cannot exist"
    correct: true
  - text: "A check of one run"
    note: "No program decides every case."
  reference_answer: "A decider, which cannot exist"
  difficulty: 2
---

## A vending machine {#brief}
<!-- locator: A vending machine -->
<!-- concept: loop-invariant -->
<!-- short -->

**A vending machine**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
