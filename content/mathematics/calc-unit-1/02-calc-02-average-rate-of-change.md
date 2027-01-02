---
slug: calc-02-average-rate-of-change
title: Average rate of change
objectives:
- What grows, and what stays fixed, between two points?
- Which missing number changes the claim most?
concepts:
- average-rate
exercises:
- key: trace
  concept: average-rate
  kind: check
  dimension: application
  format: order
  prompt: Build the average rate steps in order.
  items:
  - Note the starting speed and time
  - Note the ending speed and time
  - Subtract and divide
  reference_answer: Note the starting speed and time → Note the ending speed and time → Subtract and divide
  difficulty: 2
- key: measure
  concept: average-rate
  kind: check
  dimension: application
  format: numeric
  prompt: A car goes from 20 km/h at t=0 to 50 km/h at t=6. What is the average acceleration?
  answer: 5
  tolerance: 0
  reference_answer: Change in speed over change in time is 30/6 = 5.
  difficulty: 2
- key: repair
  concept: average-rate
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Average rate needs both the change and the interval.
  difficulty: 2
  format: fix
  lines:
  - Average rate is rise over run
  - Average speed is just the ending speed
  - You need the total change and the total time
  wrong: 1
  fix: Average speed needs distance and time
  decoys:
  - Color of the car matters
  replies:
  - piece: Color of the car matters
    note: Color does not affect the rate.
- key: decision
  concept: average-rate
  kind: check
  dimension: application
  prompt: An AI reports the average speed was 40. What number is missing that would change the claim most?
  reference_answer: Average speed needs distance and time.
  difficulty: 2
  format: blanks
  text: The missing number is {{the total distance}}.
  decoys:
  - the color of the car
  replies:
  - piece: the color of the car
    note: Color does not affect the rate.
- key: new-case
  concept: average-rate
  kind: check
  dimension: application
  prompt: Speed goes from 10 to 40 km/h in 5 seconds. Average acceleration?
  reference_answer: 30 over 5 is 6.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: another-trace
  concept: average-rate
  kind: check
  dimension: application
  prompt: What grows, and what stays fixed, between two points?
  reference_answer: Average rate needs both the change and the interval.
  difficulty: 2
  format: choice
  options:
  - text: The change and the interval
    correct: true
  - text: Only the ending value
    note: Average needs the full change.
  case_of: trace
- key: another-measure
  concept: average-rate
  kind: check
  dimension: application
  format: numeric
  prompt: Position goes from 0 to 30 meters in 10 seconds. Average speed?
  answer: 3
  tolerance: 0
  reference_answer: 30 over 10 is 3.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: average-rate
  kind: check
  dimension: application
  prompt: An AI reports the average speed was 40. What number is missing that would change the claim most?
  reference_answer: Average speed needs distance and time.
  difficulty: 2
  format: choice
  options:
  - text: The total distance traveled
    correct: true
  - text: The color of the car
    note: Color does not affect the rate.
  case_of: repair
- key: another-decision
  concept: average-rate
  kind: check
  dimension: application
  format: numeric
  prompt: A car goes from 20 km/h at t=0 to 50 km/h at t=6. What is the average acceleration?
  answer: 5
  tolerance: 0
  reference_answer: Change in speed over change in time is 30/6 = 5.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: average-rate
  kind: check
  dimension: application
  prompt: Height goes from 2 m to 8 m in 3 seconds. Average rate of change?
  reference_answer: 6 over 3 is 2.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: average-rate
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A car goes from 20 km/h at t=0 to 50 km/h at t=6. What is the average acceleration?
  reference_answer: Change in speed over change in time is 30/6 = 5.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: average-rate
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: An AI reports the average speed was 40. What number is missing that would change the claim most?
  reference_answer: Average speed needs distance and time.
  difficulty: 3
  format: choice
  options:
  - text: The total distance traveled
    correct: true
  - text: The color of the car
    note: Color does not affect the rate.
- key: elsewhere
  concept: average-rate
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Height goes from 2 m to 8 m in 3 seconds. Average rate of change?
  reference_answer: 6 over 3 is 2.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: average-rate
  kind: end_check
  stage: apply
  dimension: application
  prompt: What grows, and what stays fixed, between two points?
  reference_answer: Average rate needs both the change and the interval.
  difficulty: 2
  format: choice
  options:
  - text: The change and the interval
    correct: true
  - text: Only the ending value
    note: Average needs the full change.
- key: sequence
  concept: average-rate
  kind: end_check
  dimension: application
  format: order
  prompt: Put the average rate steps in order.
  items:
  - Note the starting speed and time
  - Note the ending speed and time
  - Subtract and divide
  reference_answer: Note the starting speed and time → Note the ending speed and time → Subtract and divide
  difficulty: 2
  stage: apply
---

## Average rate of change {#prediction}
<!-- locator: Average rate of change -->
<!-- concept: average-rate -->
<!-- short -->

An AI reports the average speed was 40. What number is missing that would change the claim most?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: average-rate -->
<!-- short -->

The average rate is the rise over the run between two points. It hides everything that happened in between.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: average-rate -->
<!-- short -->

**An AI reports the average speed was 40. What number is missing that would change the claim most?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Average speed needs distance and time. Color does not affect the rate.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Average rate needs both the change and the interval.

**Check your result.** Height goes from 2 m to 8 m in 3 seconds. Average rate of change? 2. 6 over 3 is 2.

## Average rate of change {#read}
<!-- locator: Full text -->

**What grows, and what stays fixed, between two points?** Average rate needs both the change and the interval.

The average rate is the rise over the run between two points. It hides everything that happened in between.

1. Note the starting speed and time
2. Note the ending speed and time
3. Subtract and divide

**A car goes from 20 km/h at t=0 to 50 km/h at t=6. What is the average acceleration?** Change in speed over change in time is 30/6 = 5.

Average speed needs distance and time. Color does not affect the rate.

**An AI reports the average speed was 40. What number is missing that would change the claim most?** Average speed needs distance and time.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
