---
slug: calc-25-differential-equations
title: Differential equations
objectives:
- When can you write a rule that the rate depends on the current state?
- How do you check that a proposed solution really fits the rule?
concepts:
- differential-equations
exercises:
- key: trace
  concept: differential-equations
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that check a proposed solution.
  items:
  - Write the rate rule
  - Differentiate the proposed function
  - Check that the derivative matches the rule
  reference_answer: Write the rule, differentiate the proposal, check they match.
  difficulty: 2
- key: measure
  concept: differential-equations
  kind: check
  dimension: application
  format: numeric
  prompt: Coffee starts at 80 degrees above room temperature. Cooling rate is minus 0.1 times the excess. Instantaneous rate at the start?
  answer: -8
  tolerance: 0
  reference_answer: Rate equals minus 0.1 times 80, so minus 8 degrees per unit time.
  difficulty: 2
- key: repair
  concept: differential-equations
  kind: check
  dimension: application
  prompt: Find the faulty claim and replace it.
  reference_answer: A solution must satisfy the rate rule, not merely match the starting value.
  difficulty: 2
  format: fix
  lines:
  - A solution must match the rate rule at every moment
  - Matching the starting value is enough
  - Check by differentiating the proposal
  wrong: 1
  fix: Matching the starting value is not enough
  decoys:
  - Matching the starting value is enough
  replies:
  - piece: Matching the starting value is enough
    note: Many curves pass through one point. Only one family matches the rate.
- key: decision
  concept: differential-equations
  kind: check
  dimension: application
  prompt: Which rule describes cooling toward room temperature?
  reference_answer: Rate of excess temperature equals a negative constant times the excess.
  difficulty: 2
  format: blanks
  text: Rate of excess equals {{a negative constant times the excess}}.
  decoys:
  - a positive constant times the excess
  replies:
  - piece: a positive constant times the excess
    note: That would make the coffee heat up.
- key: new-case
  concept: differential-equations
  kind: check
  dimension: application
  format: numeric
  prompt: Excess is 40 and k is minus 0.1. Instantaneous cooling rate?
  answer: -4
  tolerance: 0
  reference_answer: Rate equals k times excess, so minus 0.1 times 40 is minus 4.
  difficulty: 2

- key: end-check
  concept: differential-equations
  kind: end_check
  stage: apply
  dimension: application
  prompt: What must a proposed solution match besides the starting value?
  format: choice
  options:
  - text: The rate rule at every moment
    correct: true
  - text: Only the starting value
    note: Many curves share one point.
  reference_answer: The derivative must match the rate rule.
  difficulty: 2
- key: differential-equations-contrast
  concept: differential-equations
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: Two proposed cooling curves start at the observed temperature. Which test can rule one out?
  reference_answer: One mismatch in the rate equation rules out the entire candidate.
  format: choice
  options:
  - text: Recheck the shared initial value
    note: One mismatch in the rate equation rules out the entire candidate.
  - text: Compare its derivative with the specified rate at a later time
    correct: true
- key: differential-equations-field
  concept: differential-equations
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: A tank drains at a rate of 0.04 times its current volume per minute. At 150 liters what is
    the signed rate in liters per minute?
  reference_answer: Volume decreases, so multiply 150 by minus 0.04.
  format: numeric
  answer: -6.0
  tolerance: 0
- key: differential-equations-practice
  concept: differential-equations
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A model obeys y prime equals 3y. What slope must it have where y is 7?
  reference_answer: The equation sets the slope at three times the value.
  format: numeric
  answer: 21.0
  tolerance: 0
- key: differential-equations-revisit
  concept: differential-equations
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A room is at 20 degrees. Cooling follows minus 0.2 times the excess above room temperature.
    What is the signed rate at 30 degrees?
  reference_answer: The excess is ten, so the rate is minus two.
  format: numeric
  answer: -2.0
  tolerance: 0
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: differential-equations -->
<!-- short -->

An AI says the coffee cools at a constant 2 degrees per minute. What observation would show that the rate is not constant?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: differential-equations -->
<!-- short -->

A differential equation relates a quantity to its own rate of change. Newton’s law of cooling says the excess temperature changes in proportion to itself, toward room temperature. Checking a solution means differentiating it and seeing that the derivative matches the rule, not only the start.

### Follow the rule
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: differential-equations -->
<!-- short -->

**An AI writes: the curve passes through the starting point, so it solves the equation. Which check is missing?**

Many curves share one point. The rate rule is what selects the family.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: differential-equations -->

Unlimited exponential growth and cooling toward a room temperature are both differential equations. They differ in the sign and in whether there is a ceiling. The form of the rule is the claim you have to test.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: differential-equations -->

What measurement, taken later, would show that a cooling rule has stopped fitting?
