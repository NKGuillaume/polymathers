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
  prompt: "Tasks become dots. A task that must finish before another becomes a line. What was left out?"
  options:
  - text: "Anything that was not a must-finish-before link"
    correct: true
  - text: "The drawing shows every fact about the kitchen"
    note: That is the claim that fails.
  reference_answer: "Anything that was not a must-finish-before link"
  difficulty: 2
- key: field-02
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Chopping requires the washed vegetables, and washing requires the chopped ones. What is blocked?"
  options:
  - text: "Any starting order"
    correct: true
  - text: "Only the last task"
    note: That is the claim that fails.
  reference_answer: "Any starting order"
  difficulty: 2
- key: field-03
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Six prep tasks, connected, no loop. How many must-finish links?"
  options:
  - text: "Five"
    correct: true
  - text: "Six"
    note: That is the claim that fails.
  reference_answer: "Five"
  difficulty: 2
- key: field-04
  concept: shortest-paths
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "One route has two steps of cost 3. Another has one step of cost 8. Which is cheaper?"
  options:
  - text: "The two steps, total 6"
    correct: true
  - text: "The single step"
    note: That is the claim that fails.
  reference_answer: "The two steps, total 6"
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
