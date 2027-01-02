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
  format: blanks
  prompt: Complete the identity for the exponential that is its own derivative.
  text: "The base is {{e}}."
  decoys: ["10", "2"]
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
- key: number-e-contrast
  concept: number-e
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: Which derivative at zero distinguishes the base e from the base 10?
  reference_answer: Both powers start at one. Their slopes there are the natural logs of their bases.
  format: choice
  options:
  - text: The initial slope is one
    correct: true
  - text: The initial value is one
    note: Both powers start at one. Their slopes there are the natural logs of their bases.
- key: number-e-field
  concept: number-e
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: A signal follows exp(t). At the time its value reaches 12, what is its instantaneous rate?
  reference_answer: The exponential with base e is its own derivative.
  format: numeric
  answer: 12.0
  tolerance: 0
- key: number-e-practice
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: If the natural log of a base is one, what is the base to two decimal places?
  reference_answer: Exponentiate one and round 2.71828 to two decimals.
  format: numeric
  answer: 2.72
  tolerance: 0
- key: number-e-revisit
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: For y equal to e raised to x, what is the slope at zero?
  reference_answer: The slope is e raised to zero.
  format: numeric
  answer: 1.0
  tolerance: 0
- key: continuous-growth-contrast
  concept: continuous-growth
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: Which observation fits constant positive proportional growth?
  reference_answer: A fixed proportional rate multiplies the current amount.
  format: choice
  options:
  - text: Doubling the amount doubles the instantaneous gain
    correct: true
  - text: Doubling the amount leaves the gain fixed
    note: A fixed proportional rate multiplies the current amount.
- key: continuous-growth-field
  concept: continuous-growth
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: A subscription base of 600 grows continuously at a relative rate of 0.03 per month. What is
    its current gain in subscriptions per month?
  reference_answer: Multiply 600 by 0.03.
  format: numeric
  answer: 18.0
  tolerance: 0
- key: continuous-growth-practice
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A balance of 400 is gaining 20 per year. What is the instantaneous relative rate as a percentage?
  reference_answer: Divide 20 by 400 and multiply by 100.
  format: numeric
  answer: 5.0
  tolerance: 0
- key: continuous-growth-revisit
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A quantity grows at 6 units per minute. If its size triples at the same relative rate, what
    is the new rate in units per minute?
  reference_answer: Tripling the size triples the gain.
  format: numeric
  answer: 18.0
  tolerance: 0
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
