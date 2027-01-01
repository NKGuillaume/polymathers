---
slug: calc-23-natural-logs
title: Natural logs
objectives:
- When does taking a log turn proportional growth into a straight line?
- What does the slope of that line mean?
concepts:
- natural-logs
exercises:
- key: trace
  concept: natural-logs
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that turn an exponential into a straight line.
  items:
  - Start with amount equals A times e to the kt
  - Take the natural log of both sides
  - Read the slope of the resulting line as k
  reference_answer: Start with the exponential, take ln, read the slope as k.
  difficulty: 2
- key: measure
  concept: natural-logs
  kind: check
  dimension: application
  format: numeric
  prompt: y equals e to the 0.2 t. Slope of ln(y) versus t?
  answer: 0.2
  tolerance: 0
  reference_answer: ln of e to the 0.2 t is 0.2 t, so the slope is 0.2.
  difficulty: 2
- key: repair
  concept: natural-logs
  kind: check
  dimension: application
  prompt: Find the faulty claim and replace it.
  reference_answer: The log of a product is the sum of the logs, not the product of the logs.
  difficulty: 2
  format: fix
  lines:
  - ln of a product equals the sum of the lns
  - ln of a product equals the product of the lns
  - ln undoes the exponential base e
  wrong: 1
  fix: ln of a product equals the sum of the lns
  decoys:
  - ln of a product equals the product of the lns
  replies:
  - piece: ln of a product equals the product of the lns
    note: Logs turn products into sums.
- key: decision
  concept: natural-logs
  kind: check
  dimension: application
  prompt: Which plot turns pure exponential growth into a straight line?
  reference_answer: A plot of the natural log of the amount against time.
  difficulty: 2
  format: blanks
  text: Plot {{ln of the amount}} against time.
  decoys:
  - the amount itself
  replies:
  - piece: the amount itself
    note: The amount curves. Its log is the straight line.
- key: new-case
  concept: natural-logs
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of ln(x) at x equals 5?
  answer: 0.2
  tolerance: 0
  reference_answer: Derivative of ln(x) is 1/x, so at 5 it is 0.2.
  difficulty: 2

- key: end-check
  concept: natural-logs
  kind: end_check
  stage: apply
  dimension: application
  prompt: What is the derivative of ln(x)?
  format: blanks
  text: The derivative is {{1/x}}.
  decoys:
  - ln(x)
  replies:
  - piece: ln(x)
    note: That is the function, not its derivative.
  reference_answer: The derivative of ln(x) is 1/x.
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: natural-logs -->
<!-- short -->

An AI plots the raw user counts and says the growth is linear because the last two points look straight. What would you plot instead?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: natural-logs -->
<!-- short -->

The natural log undoes the exponential. Taking ln of an exponential amount turns the curve into a straight line whose slope is the growth rate k. That is how you read a rate off a log plot.

### Follow the rule
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: natural-logs -->
<!-- short -->

**An AI writes: the log of a product is the product of the logs. Which identity fails?**

Test on  e times e. The log of the product is 2. The product of the logs is 1.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: natural-logs -->

ln(x) is only defined for positive x. A zero or negative amount cannot be plotted on a log scale. That boundary is part of the rule, not an edge case to ignore.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: natural-logs -->

If the log plot bends downward, what has the pure exponential rule stopped capturing?
