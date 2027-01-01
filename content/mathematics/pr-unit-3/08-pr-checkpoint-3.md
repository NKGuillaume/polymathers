---
slug: pr-checkpoint-3
title: 'Checkpoint: A board games rules'
objectives:
- Can you use the unit without the lesson name?
concepts:
- direct-proof
- counterexamples
- proof-by-cases
- contrapositive
- proof-by-contradiction
- stuck-proofs
exercises:
- key: field-01
  concept: direct-proof
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Show that a winning score is at least 10. Which do you assume?"
  options:
  - text: "The score is a winning score"
    correct: true
  - text: "The score is at least 10"
    note: "Assume the start."
  reference_answer: "The score is a winning score"
  difficulty: 2
- key: field-02
  concept: counterexamples
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The rule says every roll is at least 1. You roll a 0. What happens to the rule?"
  options:
  - text: "It is dead"
    correct: true
  - text: "It needs more rolls"
    note: "One counterexample ends a for-all."
  reference_answer: "It is dead"
  difficulty: 2
- key: field-03
  concept: proof-by-cases
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The rules cover wins and losses and say nothing about a draw. Which case is missing?"
  options:
  - text: "The draw"
    correct: true
  - text: "The wins"
    note: "Cases must cover everything."
  reference_answer: "The draw"
  difficulty: 2
- key: field-04
  concept: contrapositive
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Show that a doubled stake means a win, using the flipped form. Which do you take as given?"
  options:
  - text: "You did not move"
    correct: true
  - text: "You rolled a 6"
    note: "Assume not Q."
  reference_answer: "You did not move"
  difficulty: 2
- key: field-05
  concept: proof-by-contradiction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Prove there is no move that scores 100. Which do you assume?"
  options:
  - text: "There is a move that scores 100"
    correct: true
  - text: "There is no such move"
    note: "Assume the opposite."
  reference_answer: "There is a move that scores 100"
  difficulty: 2
- key: field-06
  concept: stuck-proofs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You cannot see how to show the round finishes. What do you put on paper before any method?"
  options:
  - text: "Write what you know and what you want"
    correct: true
  - text: "Pick a method at random"
    note: "Name the gap first."
  reference_answer: "Write what you know and what you want"
  difficulty: 2
---

## A board game's rules {#brief}
<!-- locator: A board game's rules -->
<!-- concept: direct-proof -->
<!-- short -->

**A board game's rules**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
