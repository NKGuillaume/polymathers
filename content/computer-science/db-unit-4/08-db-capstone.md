---
slug: db-capstone
title: "Capstone: A learning app schema"
objectives:
- Where does each fact live once?
- Which query is slow, and what makes it fast?
concepts:
- db-normal
- db-sql
- db-index
exercises:
- key: field-01
  concept: db-normal
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A learner's email is copied onto every progress row. A change updates half of them. Where should the email live?"
  options:
  - text: "Once, on the learner"
    correct: true
  - text: "On every progress row"
    note: Two copies can disagree.
  reference_answer: "Store each fact once."
  difficulty: 3
- key: field-02
  concept: db-sql
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You want lessons finished by one learner. What does the filter name?"
  options:
  - text: "That learner"
    correct: true
  - text: "The whole table"
    note: The filter is the cut.
  reference_answer: "The filter decides the rows."
  difficulty: 3
- key: field-03
  concept: db-index
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A lookup by email scans every learner. What skips that scan?"
  options:
  - text: "An index on email"
    correct: true
  - text: "A faster server"
    note: The plan is a full scan.
  reference_answer: "An index finds rows without reading the whole table."
  difficulty: 3
---

## A learning app schema {#brief}
<!-- locator: A learning app schema -->
<!-- concept: db-normal -->
<!-- short -->

Design the schema, name five queries, and make the slowest one fast.

## Before you start {#read}
<!-- locator: Full text -->

Store each fact once. A filter decides the rows. An index skips a full scan.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which query would you index first, and what plan would show you it was the wrong one?
