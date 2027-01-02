---
slug: dm-checkpoint-4
title: 'Checkpoint: A kitchen prep list'
objectives:
- Can you use the unit without the lesson name?
concepts:
- graph-models
- acyclic-graphs
- tree-graphs
- shortest-paths
exercises:
- key: field-01
  concept: graph-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The cook draws a dot per task and a line only for a must-finish-before link. Which fact is now invisible?"
  options:
  - text: "Any fact that was not a must-finish-before link"
    correct: true
  - text: "Every fact about the kitchen"
    note: "The line is a choice."
  reference_answer: "Any fact that was not a must-finish-before link"
  difficulty: 2
- key: field-02
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Washing waits on chopping, and chopping waits on washing. What can the cook do first?"
  options:
  - text: "Nothing, until one wait is removed"
    correct: true
  - text: "Start with washing"
    note: "A loop has no first task."
  reference_answer: "Nothing, until one wait is removed"
  difficulty: 2
- key: field-03
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Eight stations, every station reachable, and no loop in the links. How many links is that?"
  options:
  - text: "Seven"
    correct: true
  - text: "Eight"
    note: "A tree on n dots has n minus 1 lines."
  reference_answer: "Seven"
  difficulty: 2
- key: field-04
  concept: shortest-paths
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The walk-in fridge is two corridors of length 3, or one corridor of length 7. Which walk is shorter?"
  options:
  - text: "The two corridors, total 6"
    correct: true
  - text: "The single corridor of 7"
    note: "Cost, not count, decides."
  reference_answer: "The two steps, total 4"
  difficulty: 2
---

## A kitchen prep list {#brief}
<!-- locator: A kitchen prep list -->
<!-- concept: graph-models -->
<!-- short -->

**A kitchen prep list**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
