---
slug: calc-22-exponential-growth-and-e
title: Exponential growth and e
objectives:
- When is the rate of change proportional to the current amount?
- Why does the base e appear instead of some other number?
concepts:
- number-e
- continuous-growth
exercises:
- key: trace
  concept: continuous-growth
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that turn a proportional growth rule into an exponential.
  items:
  - Write that the rate equals k times the current amount
  - Ask which function has that property
  - Recognize that e to the kt is the unique answer up to a constant
  reference_answer: Rate equals k times amount, then find the function with that property, then name e to the kt.
  difficulty: 2
- key: measure
  concept: number-e
  kind: check
  dimension: application
  format: numeric
  prompt: The limit of (1 + 1/n)^n as n grows is about 2.718. To one decimal, what is that number?
  answer: 2.7
  tolerance: 0.05
  reference_answer: The limit is e, about 2.718, so 2.7 to one decimal.
  difficulty: 2
- key: repair
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: Find the faulty claim and replace it.
  reference_answer: Proportional growth means the rate depends on the current amount, not that the amount is fixed.
  difficulty: 2
  format: fix
  lines:
  - The rate equals k times the current amount
  - So the amount never changes
  - The solution is a multiple of e to the kt
  wrong: 1
  fix: So the amount changes in proportion to itself
  decoys:
  - So the amount never changes
  replies:
  - piece: So the amount never changes
    note: A nonzero rate means the amount is changing.
- key: decision
  concept: number-e
  kind: check
  dimension: application
  prompt: Which base makes the derivative of the exponential equal the exponential itself?
  reference_answer: Only base e has that property.
  difficulty: 2
  format: blanks
  text: The unique base is {{e}}.
  decoys:
  - "10"
  - "2"
  replies:
  - piece: "10"
    note: The derivative of 10^x is 10^x times ln(10), not 10^x itself.
- key: new-case
  concept: continuous-growth
  kind: check
  dimension: application
  format: numeric
  prompt: Amount is 100 and k is 0.1. Instantaneous rate of growth?
  answer: 10
  tolerance: 0
  reference_answer: Rate equals k times amount, so 0.1 times 100 is 10.
  difficulty: 2

- key: end-e
  concept: number-e
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which number is the base whose exponential is its own derivative?
  options:
  - text: e
    correct: true
  - text: "10"
    note: The derivative of 10^x carries an extra factor.
  reference_answer: Only e has that property.
  difficulty: 1
- key: end-growth
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Amount is 50 and k is 0.2. Instantaneous rate?
  answer: 10
  tolerance: 0
  reference_answer: Rate equals k times amount.
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: continuous-growth -->
<!-- short -->

An AI says the app will double every month forever. What would make that claim fail?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: number-e -->
<!-- short -->

When the rate of change is proportional to the current amount, the solution is exponential. The base e is the unique number whose exponential is its own derivative. That is why continuous compounding and continuous growth both land on e.

### Follow the rule
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: continuous-growth -->
<!-- short -->

**An AI writes: the rate is k times the amount, so the amount never changes. Which step fails?**

Test the claim on a small number. If the rate is nonzero, the amount is changing.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: number-e -->

The limit of (1 + 1/n)^n is e. Any other base needs an extra constant in the derivative. That constant is why e is the natural choice for continuous growth.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: continuous-growth -->

What ceiling would make “doubles every month forever” impossible? Name one resource that cannot grow without bound.
