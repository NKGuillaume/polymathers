---
slug: pr-checkpoint-4
title: 'Checkpoint: A tournament bracket'
objectives:
- Can you use the unit without the lesson name?
concepts:
- mathematical-induction
- writing-induction
- strong-induction
- recursive-induction
- broken-step
exercises:
- key: field-01
  concept: mathematical-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Fairness is shown for a final of two. What is still needed before a field of 64 is covered?"
  options:
  - text: "A step from each size to the next"
    correct: true
  - text: "The first case"
    note: "The first case alone reaches nothing further."
  reference_answer: "A step from each size to the next"
  difficulty: 2
- key: field-02
  concept: writing-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The draft labels the inductive hypothesis and then ignores it. What has to appear in the step?"
  options:
  - text: "The use of the hypothesis"
    correct: true
  - text: "The base"
    note: "A step must use the hypothesis."
  reference_answer: "The use of the hypothesis"
  difficulty: 2
- key: field-03
  concept: strong-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Building the round of 8 depends on every smaller round. Which form of induction matches?"
  options:
  - text: "Strong induction"
    correct: true
  - text: "Ordinary induction"
    note: "Strong assumes every earlier case."
  reference_answer: "Strong induction"
  difficulty: 2
- key: field-04
  concept: recursive-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Points are 0 when no matches remain and otherwise add one match. Which input is proved alone?"
  options:
  - text: "The empty bracket"
    correct: true
  - text: "The recursive line"
    note: "The base is separate."
  reference_answer: "The empty bracket"
  difficulty: 2
- key: field-05
  concept: broken-step
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The argument holds up to the sentence that handles a missing opponent. Where is the break?"
  options:
  - text: "The byes line"
    correct: true
  - text: "The closing line"
    note: "The first gap is the fault."
  reference_answer: "The byes line"
  difficulty: 2
---

## A tournament bracket {#brief}
<!-- locator: A tournament bracket -->
<!-- concept: mathematical-induction -->
<!-- short -->

**A tournament bracket**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
