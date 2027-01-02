---
slug: systems-checkpoint-2
title: 'Checkpoint: A university’s course sign-up'
objectives:
- Which server remembers something it shouldn’t?
concepts:
- systems-scaling
- stateless-servers
- load-balancing
- systems-health-checks
- rate-limiting
exercises:
- key: field-01
  concept: systems-scaling
  kind: end_check
  stage: apply
  dimension: application
  prompt: A registration worker processes 60 enrollments per minute. How many independent workers for 270
    per minute?
  reference_answer: Four can process only 240.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-02
  concept: stateless-servers
  kind: end_check
  stage: apply
  dimension: application
  prompt: A student’s saved timetable vanishes after replacing a worker. What must survive replacement?
  reference_answer: The schedule belongs to the student.
  difficulty: 2
  format: choice
  options:
  - text: The old process ID
    note: The schedule belongs to the student.
  - text: A shared student schedule
    correct: true
- key: field-03
  concept: load-balancing
  kind: end_check
  stage: apply
  dimension: application
  prompt: Six advisors receive 42 appointments in complete rotation. Appointments per advisor?
  reference_answer: Every round assigns six appointments.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: field-04
  concept: systems-health-checks
  kind: end_check
  stage: apply
  dimension: application
  prompt: Of twelve registration nodes, three cannot load course data and two others are starting. How many
    are ready?
  reference_answer: Exclude five unavailable nodes.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: field-05
  concept: rate-limiting
  kind: end_check
  stage: apply
  dimension: application
  prompt: A student may request four seats in one window and tries seven. How many attempts exceed the limit?
  reference_answer: Only four fit.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-06
  concept: load-balancing
  kind: end_check
  stage: apply
  dimension: application
  prompt: Long lab registrations leave one worker busy. What better reflects current work than lifetime assignments?
  reference_answer: Active work reflects unfinished registrations.
  difficulty: 2
  format: choice
  options:
  - text: Date the machine was purchased
    note: Active work reflects unfinished registrations.
  - text: Open requests
    correct: true
- key: field-07
  concept: systems-scaling
  kind: end_check
  stage: apply
  dimension: application
  prompt: A shared registrar accepts 90 writes per second. Four portals each send 40. Maximum completed per
    second?
  reference_answer: The registrar limits writes.
  difficulty: 2
  format: numeric
  answer: 90
  tolerance: 0
- key: field-08
  concept: systems-health-checks
  kind: end_check
  stage: apply
  dimension: application
  prompt: Checks every six seconds begin at second six. Remove on the second consecutive failure. Earliest
    removal second?
  reference_answer: Failures occur at six and twelve.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: field-09
  concept: stateless-servers
  kind: end_check
  stage: apply
  dimension: application
  prompt: What experiment checks that course selections travel with the student?
  reference_answer: Crossing servers tests independence.
  difficulty: 2
  format: choice
  options:
  - text: Switch machines between add and view
    correct: true
  - text: Refresh repeatedly on one machine
    note: Crossing servers tests independence.
- key: field-10
  concept: rate-limiting
  kind: end_check
  stage: apply
  dimension: application
  prompt: An allowance fills by two each second to a maximum of seven. From empty after five seconds how many
    immediate calls fit?
  reference_answer: The maximum cuts off the extra refill.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
---

## A university’s course sign-up {#brief}
<!-- locator: A university’s course sign-up -->

<!-- short -->

**A university’s course sign-up**

Open a university registration window. Follow a student between servers and check which limits should apply across the whole service.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

Which server remembers something it shouldn’t?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
