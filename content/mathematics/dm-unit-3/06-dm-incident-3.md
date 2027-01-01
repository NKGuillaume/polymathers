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
  - Time grew like the square of the input, not in proportion to it
  - The reading forces it
  - A measurement showing the time only doubled when the input doubled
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
- key: second-look
  concept: growth-rates
  kind: check
  dimension: application
  format: numeric
  case_of: case
  prompt: "How many readings force the diagnosis?"
  answer: 1
  tolerance: 0
  reference_answer: One reading forces the diagnosis.
  difficulty: 2
- key: evidence
  concept: growth-rates
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: "How many readings force the diagnosis?"
  answer: 1
  tolerance: 0
  reference_answer: One reading forces the diagnosis.
  difficulty: 2
- key: postmortem
  concept: growth-rates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "A measurement showing the time only doubled when the input doubled"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "A measurement showing the time only doubled when the input doubled"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: growth-rates -->
<!-- short -->

The timetable takes one second for 100 students and almost three hours for 10,000.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## The timetable blows up {#read}
<!-- locator: Full text -->

The timetable takes one second for 100 students and almost three hours for 10,000. Time grew like the square of the input, not in proportion to it

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
