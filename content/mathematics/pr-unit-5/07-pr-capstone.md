---
slug: pr-capstone
title: 'Capstone: Three faults in a search proof'
objectives:
- Which step does not follow?
- Which case was never reached?
concepts:
- broken-step
- counterexamples
- termination
exercises:
- key: field-01
  concept: broken-step
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A proof of a search is fine until the line about duplicate items. Which line is the fault?"
  options:
  - text: "The duplicate line"
    correct: true
  - text: "The closing line"
    note: The first gap is the fault.
  reference_answer: "Mark the first unsupported line."
  difficulty: 3
- key: field-02
  concept: counterexamples
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The proof says the search works for every list. An empty list returns the wrong answer. What happens to the claim?"
  options:
  - text: "It is dead"
    correct: true
  - text: "It needs more random lists"
    note: One counterexample ends a for-all.
  reference_answer: "One counterexample ends the claim."
  difficulty: 3
- key: field-03
  concept: termination
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "On a one-item list the unchecked count does not drop. What is missing?"
  options:
  - text: "A measure that shrinks on every list"
    correct: true
  - text: "A faster computer"
    note: A shrinking measure is what forces the stop.
  reference_answer: "The measure must shrink on every pass."
  difficulty: 3
---

## The search proof {#brief}
<!-- locator: The search proof -->
<!-- concept: broken-step -->
<!-- short -->

Find the planted faults. Which step does not follow, which case was missed, and what fails to shrink?

## Before you start {#read}
<!-- locator: Full text -->

One counterexample ends a for-all. The first gap is the fault. A loop stops only if something shrinks.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which fault would you fix first, and what would show the fix worked?
