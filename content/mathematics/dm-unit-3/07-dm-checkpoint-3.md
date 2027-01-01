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
  prompt: "A photo shelf of 128 is cut in half each pass. How many cuts reach a single photo?"
  options:
  - text: "Seven cuts"
    correct: true
  - text: "One hundred twenty-eight comparisons"
    note: "Each cut halves the shelf."
  reference_answer: "Seven cuts"
  difficulty: 2
- key: field-02
  concept: growth-rates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Doubling the album makes the finder about four times slower. Which shape of work is that?"
  options:
  - text: "Work that squares when the input doubles"
    correct: true
  - text: "Work that doubles when the input doubles"
    note: "Four times is the nested shape."
  reference_answer: "Work that squares when the input doubles"
  difficulty: 2
- key: field-03
  concept: arithmetic-sums
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A shrinking scan bills 6, then 5, then 4, then 3, then 2, then 1. What do you report as the work?"
  options:
  - text: "21, the sum"
    correct: true
  - text: "1, the last pass"
    note: "The job is the sum of the passes."
  reference_answer: "21, the sum"
  difficulty: 2
- key: field-04
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The bill for a shelf is 1 plus the bill for half a shelf, and an empty shelf bills 0. Which formula may stand?"
  options:
  - text: "One that fits the bill and the empty shelf"
    correct: true
  - text: "One that fits only the empty shelf"
    note: "Both the rule and the base must hold."
  reference_answer: "One that fits the bill and the empty shelf"
  difficulty: 2
- key: field-05
  concept: recursion-tree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A call tree charges 1 at every node and forks in two. Where does the bill come from?"
  options:
  - text: "The sum across every level of the tree"
    correct: true
  - text: "The cost along a single branch"
    note: "The tree is the sum of its levels."
  reference_answer: "The sum across every level of the tree"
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
