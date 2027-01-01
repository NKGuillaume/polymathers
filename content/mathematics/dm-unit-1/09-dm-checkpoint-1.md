---
slug: dm-checkpoint-1
title: 'Checkpoint: Pizza toppings and a raffle'
objectives:
- Can you use the unit without the lesson name?
concepts:
- arrangements
- counting-the-opposite
- selections
- overlapping-groups
- pascals-triangle
- pigeonhole-principle
exercises:
- key: field-01
  concept: arrangements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A raffle draws a first and second prize from 8 names, no repeat. Which count fits?"
  options:
  - text: "Multiply 8 by 7"
    correct: true
  - text: "Add 8 and 7"
    note: That is the claim that fails.
  reference_answer: "Multiply 8 by 7"
  difficulty: 2
- key: field-02
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Guests build a pizza by picking 3 toppings from 6. Order on the pizza does not matter. Which count fits?"
  options:
  - text: "Count arrangements, then divide by how many ways one topping set can be ordered"
    correct: true
  - text: "Keep every order as a different pizza"
    note: That is the claim that fails.
  reference_answer: "Count arrangements, then divide by how many ways one topping set can be ordered"
  difficulty: 2
- key: field-03
  concept: counting-the-opposite
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Of 30 raffle tickets, 5 are spoiled. Which count is the usable set?"
  options:
  - text: "30 minus 5"
    correct: true
  - text: "5 minus 30"
    note: That is the claim that fails.
  reference_answer: "30 minus 5"
  difficulty: 2
- key: field-04
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "12 want pepperoni, 9 want mushroom, 4 want both. Which is the union?"
  options:
  - text: "12 plus 9 minus 4"
    correct: true
  - text: "12 plus 9"
    note: That is the claim that fails.
  reference_answer: "12 plus 9 minus 4"
  difficulty: 2
- key: field-05
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "7 toppings and 8 pizzas. Which claim is forced?"
  options:
  - text: "Two pizzas share a topping set if each pizza picks one topping"
    correct: true
  - text: "Every pizza can have a unique topping"
    note: That is the claim that fails.
  reference_answer: "Two pizzas share a topping set if each pizza picks one topping"
  difficulty: 2
- key: field-06
  concept: pascals-triangle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The raffle prints a triangle of prize counts. Each cell is built from the two cells sitting above it. Which operation fills the cell?"
  options:
  - text: "Add the two entries above"
    correct: true
  - text: "Multiply the two entries above"
    note: Pascal adds the parents.
  reference_answer: "Each entry is the sum of the two above it."
  difficulty: 2
---

## Pizza toppings and a raffle {#brief}
<!-- locator: Pizza toppings and a raffle -->
<!-- concept: arrangements -->
<!-- short -->

**Pizza toppings and a raffle**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
