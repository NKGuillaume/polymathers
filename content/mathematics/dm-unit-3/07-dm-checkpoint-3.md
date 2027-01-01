---
slug: dm-checkpoint-3
title: 'Checkpoint: A duplicate photo finder'
objectives:
- Can you use the unit without the lesson name?
concepts:
- counting-halvings
- growth-rates
- arithmetic-sums
- recurrences
- recursion-tree
exercises:
- key: field-01
  concept: counting-halvings
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The finder halves the photo set each pass. 64 photos. How many passes to one?"
  options:
  - text: "Six halvings"
    correct: true
  - text: "Sixty-four comparisons"
    note: That is the claim that fails.
  reference_answer: "Six halvings"
  difficulty: 2
- key: field-02
  concept: growth-rates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Doubling the library quadruples the finder time. Which cost is that?"
  options:
  - text: "A nested loop"
    correct: true
  - text: "A single pass"
    note: That is the claim that fails.
  reference_answer: "A nested loop"
  difficulty: 2
- key: field-03
  concept: arithmetic-sums
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The finder spends 5, then 4, then 3, then 2, then 1 comparisons. Which number is the whole job?"
  options:
  - text: "The sum, 15"
    correct: true
  - text: "The last pass, 1"
    note: That is the claim that fails.
  reference_answer: "The sum, 15"
  difficulty: 2
- key: field-04
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Each pass costs one comparison plus whatever the half-size pass costs. Which formula is allowed?"
  options:
  - text: "One that matches the recurrence and the base"
    correct: true
  - text: "One that matches only the base"
    note: That is the claim that fails.
  reference_answer: "One that matches the recurrence and the base"
  difficulty: 2
- key: field-05
  concept: recursion-tree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Each call splits in two and every call costs 1. Which total is right?"
  options:
  - text: "The sum of every level"
    correct: true
  - text: "The cost of one branch"
    note: That is the claim that fails.
  reference_answer: "The sum of every level"
  difficulty: 2
---

## A duplicate photo finder {#brief}
<!-- locator: A duplicate photo finder -->
<!-- concept: counting-halvings -->
<!-- short -->

**A duplicate photo finder**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
