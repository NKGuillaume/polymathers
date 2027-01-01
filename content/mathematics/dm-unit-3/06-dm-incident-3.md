---
slug: dm-incident-3
title: 'Incident: The timetable blows up'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- growth-rates
exercises:
- key: case
  concept: growth-rates
  kind: check
  dimension: application
  format: steps
  reference_answer: Time grew like the square of the input, not in proportion to it
  difficulty: 2
  prompt: The timetable takes one second for 100 students and almost three hours for 10,000.
  code:
  - 100 students take 1 second
  - 10,000 students take about 3 hours
  - The input grew by 100
  - The time grew by about 10,000
  solved:
  - Time grew like the square of the input
  - A linear rule would have taken about 100 seconds
  - The nested cost is the diagnosis
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Time grew like the square of the input, not in proportion to it
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Time grew like the square of the input, not in proportion to it
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: 10,000 students take about 3 hours
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - A measurement showing the time only doubled when the input doubled
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: A measurement showing the time only doubled when the input doubled
- key: end-case
  concept: growth-rates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The timetable takes one second for 100 students and almost three hours for 10,000. Which claim fits?"
  options:
  - text: "Time grew like the square of the input, not in proportion to it"
    correct: true
  - text: A rounding error
    note: Rounding does not create this failure.
  reference_answer: "Time grew like the square of the input, not in proportion to it"
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: growth-rates -->
<!-- short -->

The timetable takes one second for 100 students and almost three hours for 10,000.

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: growth-rates -->
<!-- short -->

Time grew like the square of the input, not in proportion to it

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: growth-rates -->

Time grew like the square of the input, not in proportion to it A measurement showing the time only doubled when the input doubled
