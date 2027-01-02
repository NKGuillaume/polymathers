---
slug: os-checkpoint-1
title: 'Checkpoint: A phone with 20 apps'
objectives:
- Can you use the unit without the lesson name?
concepts:
- os-role
- os-processes
- os-syscalls
- os-fork
- os-timeslice
- os-scheduling
- os-signals
exercises:
- key: field-01
  concept: os-role
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A phone shows a map, mail, and music at once, and none of the three mentions the others. What is separating them?"
  options:
  - text: "The kernel"
    correct: true
  - text: "Each app"
    note: "The apps ignore each other."
  reference_answer: "The kernel"
  difficulty: 2
- key: field-02
  concept: os-processes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The mail app crashes. Does the map app's memory survive?"
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "Each process owns its memory."
  reference_answer: "Yes"
  difficulty: 2
- key: field-03
  concept: os-syscalls
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The camera app wants a photo. Who talks to the sensor?"
  options:
  - text: "The kernel, after a call"
    correct: true
  - text: "The app, on the wire"
    note: "The app asks. The kernel reads."
  reference_answer: "The kernel, after a call"
  difficulty: 2
- key: field-04
  concept: os-fork
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Tapping a game icon ends with the game running. Which step produced the copy that the game then replaced?"
  options:
  - text: "Fork"
    correct: true
  - text: "Exec"
    note: "Fork copies. Exec replaces."
  reference_answer: "Fork"
  difficulty: 2
- key: field-05
  concept: os-timeslice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A song and a backup share the only core. What cuts the song off before it finishes?"
  options:
  - text: "Its time slice"
    correct: true
  - text: "The song finishing"
    note: "A slice ends and the kernel switches."
  reference_answer: "Its time slice"
  difficulty: 2
- key: field-06
  concept: os-scheduling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A 20-minute photo sync and a one-tap reply are both waiting. Shortest first. Which starts?"
  options:
  - text: "The tap"
    correct: true
  - text: "The backup"
    note: "Short runs first."
  reference_answer: "The tap"
  difficulty: 2
- key: field-07
  concept: os-signals
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: The phone is low on memory and has to end some of the 20 apps. It warns them first, then gets rid of the
    ones that are still there. What can an app do in each phase?
  reference_answer: 'SIGTERM first, SIGKILL later: only the first one leaves it a say.'
  difficulty: 2
  groups:
    After the warning:
    - Store the unsent draft
    - Close the connection to the mail server
    When it is removed:
    - Nothing at all
---

## A phone with 20 apps {#brief}
<!-- locator: A phone with 20 apps -->
<!-- concept: os-role -->
<!-- short -->

**A phone with 20 apps**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
