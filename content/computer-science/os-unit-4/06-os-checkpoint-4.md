---
slug: os-checkpoint-4
title: 'Checkpoint: A photo backup service'
objectives:
- Can you use the unit without the lesson name?
concepts:
- os-filesystems
- os-blocking
- os-async
- os-containers
exercises:
- key: field-01
  concept: os-filesystems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A phone asks the backup service for holiday.jpg. What does the lookup actually return?"
  options:
  - text: "The blocks that name maps to"
    correct: true
  - text: "The name as the bytes"
    note: "The name is a map, not the bytes."
  reference_answer: "The blocks that name maps to"
  difficulty: 2
- key: field-02
  concept: os-blocking
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "One worker is stuck writing a huge video to a slow disk. How many other uploads can that same worker take?"
  options:
  - text: "None"
    correct: true
  - text: "Many"
    note: "A blocking call waits."
  reference_answer: "None"
  difficulty: 2
- key: field-03
  concept: os-async
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The service starts three uploads and keeps accepting new ones. Which calls are those?"
  options:
  - text: "Async"
    correct: true
  - text: "Blocking"
    note: "Async returns and the thread is free."
  reference_answer: "Async"
  difficulty: 2
- key: field-04
  concept: os-containers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The backup box keeps photos only in its own writable layer. The box is replaced overnight. Where are the photos?"
  options:
  - text: "Gone"
    correct: true
  - text: "On a mount"
    note: "No mount, no survival."
  reference_answer: "Gone"
  difficulty: 2
---

## A photo backup service {#brief}
<!-- locator: A photo backup service -->
<!-- concept: os-filesystems -->
<!-- short -->

**A photo backup service**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
