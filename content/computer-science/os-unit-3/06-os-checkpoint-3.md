---
slug: os-checkpoint-3
title: 'Checkpoint: A video editor'
objectives:
- Can you use the unit without the lesson name?
concepts:
- os-virtual-memory
- os-paging
- os-page-faults
- os-thrashing
exercises:
- key: field-01
  concept: os-virtual-memory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two apps on one laptop both print their own address zero. How many physical homes does the kernel give those two zeros?"
  options:
  - text: "No, the kernel maps them apart"
    correct: true
  - text: "Yes"
    note: "Own addresses, shared real memory."
  reference_answer: "No, the kernel maps them apart"
  difficulty: 2
- key: field-02
  concept: os-paging
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A game level loads and the table has a blank for one of its pages. What is that blank to the kernel?"
  options:
  - text: "A miss"
    correct: true
  - text: "A hit"
    note: "No entry means not mapped."
  reference_answer: "A miss"
  difficulty: 2
- key: field-03
  concept: os-page-faults
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A photo was swapped out hours ago and the viewer opens it. What does the kernel have to do first?"
  options:
  - text: "A fault, and the kernel brings it"
    correct: true
  - text: "The editor crashes"
    note: "A fault is a miss the kernel fills."
  reference_answer: "A fault, and the kernel brings it"
  difficulty: 2
- key: field-04
  concept: os-thrashing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A laptop fans quietly, the processor meter stays low, and the disk light never blinks off. What is the useful upgrade?"
  options:
  - text: "Memory, to stop the faults"
    correct: true
  - text: "A faster processor"
    note: "Idle processor cannot be the cause."
  reference_answer: "Memory, to stop the faults"
  difficulty: 2
---

## A video editor {#brief}
<!-- locator: A video editor -->
<!-- concept: os-virtual-memory -->
<!-- short -->

**A video editor**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
