---
slug: os-checkpoint-2
title: 'Checkpoint: A ticket office'
objectives:
- Can you use the unit without the lesson name?
concepts:
- os-threads
- os-races
- os-locks
- os-condvar
- os-semaphores
- os-deadlock
exercises:
- key: field-01
  concept: os-threads
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two window clerks run inside one booking program. Can clerk A read a variable clerk B just set?"
  options:
  - text: "Yes, they share its memory"
    correct: true
  - text: "No, they are separate programs"
    note: "Threads share the process memory."
  reference_answer: "Yes, they share its memory"
  difficulty: 2
- key: field-02
  concept: os-races
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The board shows 12 seats. Both windows read 12 and both write 11. What does the board show?"
  options:
  - text: "39"
    correct: true
  - text: "38"
    note: "One decrement is lost."
  reference_answer: "39"
  difficulty: 2
- key: field-03
  concept: os-locks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Both windows sell the last seat in the same second. What would have stopped both sales landing?"
  options:
  - text: "A lock around the update"
    correct: true
  - text: "A second counter"
    note: "One in at a time."
  reference_answer: "A lock around the update"
  difficulty: 2
- key: field-04
  concept: os-condvar
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Window 3 is asleep until a refund comes in. What must the refund path do to wake it?"
  options:
  - text: "Signal the condition"
    correct: true
  - text: "Hope the clerk is looping"
    note: "The signal is the wake."
  reference_answer: "Signal the condition"
  difficulty: 2
- key: field-05
  concept: os-semaphores
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The office has four open windows. What starting count lets all four serve before anyone waits?"
  options:
  - text: "4"
    correct: true
  - text: "1"
    note: "A count of 4 is not a lock."
  reference_answer: "4"
  difficulty: 2
- key: field-06
  concept: os-deadlock
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Window 1 will not release the seat book until it gets the card reader. Window 2 will not release the card reader until it gets the seat book. What is this?"
  options:
  - text: "Deadlock"
    correct: true
  - text: "A race"
    note: "Each holds what the other needs."
  reference_answer: "Deadlock"
  difficulty: 2
---

## A ticket office {#brief}
<!-- locator: A ticket office -->
<!-- concept: os-threads -->
<!-- short -->

**A ticket office**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
