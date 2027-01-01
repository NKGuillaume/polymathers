---
slug: db-checkpoint-1
title: "Checkpoint: A pet clinic"
objectives:
- Can you use the unit without the lesson name?
concepts:
- db-tables
- db-keys
- db-constraints
- db-normal
- db-denormal
- db-nosql
exercises:
- key: field-01
  concept: db-tables
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A boarding kennel keeps animals and the people who drop them off in a single sheet. What belongs in separate tables?"
  options:
  - text: "Pets and owners into two tables"
    correct: true
  - text: "Nothing"
    note: "One kind per table."
  reference_answer: "Pets and owners into two tables"
  difficulty: 2
- key: field-02
  concept: db-keys
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Three cats in the system share one name. Which value can still identify each row?"
  options:
  - text: "A primary key"
    correct: true
  - text: "The name"
    note: "A name can repeat."
  reference_answer: "A primary key"
  difficulty: 2
- key: field-03
  concept: db-constraints
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Someone submits a visit for an owner id that does not exist. What stops that row landing?"
  options:
  - text: "The database"
    correct: true
  - text: "Nobody"
    note: "A constraint refuses."
  reference_answer: "The database"
  difficulty: 2
- key: field-04
  concept: db-normal
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A phone number lives on the person and was also pasted onto each appointment. Half the appointments still show the old number. Why?"
  options:
  - text: "The fact was stored more than once"
    correct: true
  - text: "The phone was stored once"
    note: "Once cannot disagree."
  reference_answer: "The fact was stored more than once"
  difficulty: 2
- key: field-05
  concept: db-denormal
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Staff paste the animal's name onto each appointment so the day list needs no lookup. What can go wrong after a rename?"
  options:
  - text: "A stale copy after a rename"
    correct: true
  - text: "None"
    note: "A copy can lag."
  reference_answer: "A stale copy after a rename"
  difficulty: 2
- key: field-06
  concept: db-nosql
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Appointments are stored as whole documents that embed the animal. Which question now needs many reads?"
  options:
  - text: "Every pet for one owner"
    correct: true
  - text: "Reading one visit"
    note: "No join across documents."
  reference_answer: "Every pet for one owner"
  difficulty: 2
---

## A pet clinic {#brief}
<!-- locator: A pet clinic -->
<!-- concept: db-tables -->
<!-- short -->

**A pet clinic**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
