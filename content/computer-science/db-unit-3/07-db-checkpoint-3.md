---
slug: db-checkpoint-3
title: "Checkpoint: A record shop"
objectives:
- Can you use the unit without the lesson name?
concepts:
- db-index
- db-btree
- db-multicol
- db-plan
- db-nplus1
exercises:
- key: field-01
  concept: db-index
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Cashiers type a title and expect one album. What does a title index let them avoid?"
  options:
  - text: "Reading every album"
    correct: true
  - text: "Nothing"
    note: "An index finds without a full read."
  reference_answer: "Reading every album"
  difficulty: 2
- key: field-02
  concept: db-btree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Staff hunt one album in a tree of title pages. How many pages does that hunt touch?"
  options:
  - text: "A few pages"
    correct: true
  - text: "Every title"
    note: "A lookup is a short walk."
  reference_answer: "A few pages"
  difficulty: 2
- key: field-03
  concept: db-multicol
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The side list is ordered by artist then title. A buyer types only a title. Can that list be used?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "Title is not the left column."
  reference_answer: "No"
  difficulty: 2
- key: field-04
  concept: db-plan
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The planner's output shows every album being read. Which step in that output is the expensive one?"
  options:
  - text: "That scan"
    correct: true
  - text: "An index lookup of one row"
    note: "The big read is the cost."
  reference_answer: "That scan"
  difficulty: 2
- key: field-05
  concept: db-nplus1
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A page lists 200 albums, then asks for each album's artist separately. How many database trips is that?"
  options:
  - text: "201"
    correct: true
  - text: "1"
    note: "One for the list, one per album."
  reference_answer: "201"
  difficulty: 2
---

## A record shop {#brief}
<!-- locator: A record shop -->
<!-- concept: db-index -->
<!-- short -->

**A record shop**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
