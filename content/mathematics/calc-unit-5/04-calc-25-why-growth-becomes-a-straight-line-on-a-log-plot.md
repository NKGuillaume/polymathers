---
slug: calc-25-why-growth-becomes-a-straight-line-on-a-log-plot
title: Why growth becomes a straight line on a log plot
objectives:
- Why does exponential growth look straight on a log plot?
- What does the slope of the log plot equal?
concepts:
- log-plots
exercises:
- key: trace
  concept: log-plots
  kind: check
  dimension: application
  format: order
  prompt: Build the log-plot idea in order.
  items:
  - Take the logarithm of the exponential
  - Get a linear function of time
  - The slope is the growth rate
  reference_answer: Take the logarithm of the exponential → Get a linear function of time → The slope is the growth rate
  difficulty: 2
- key: measure
  concept: log-plots
  kind: check
  dimension: application
  format: numeric
  prompt: y = e^(0.2 t). Slope of ln(y) versus t?
  answer: 0.2
  tolerance: 0
  reference_answer: ln(y) = 0.2 t; slope is 0.2.
  difficulty: 2
- key: repair
  concept: log-plots
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: A straight line on a log plot means constant relative growth.
  difficulty: 2
  format: fix
  lines:
  - Log of exponential is linear
  - Any curve is straight on a log plot
  - Slope equals the growth rate k
  wrong: 2
  fix: Only constant relative growth is straight on a log plot
  decoys:
  - Slope is zero
  replies:
  - piece: Slope is zero
    note: Slope is the growth rate.
- key: decision
  concept: log-plots
  kind: check
  dimension: application
  prompt: What does the slope of the log plot equal?
  reference_answer: The continuous growth rate k.
  difficulty: 2
  format: blanks
  text: The continuous growth rate {{k}}.
  decoys:
  - the initial amount
  replies:
  - piece: the initial amount
    note: Slope is the rate, not the start value.
- key: new-case
  concept: log-plots
  kind: check
  dimension: application
  prompt: y = 5 e^(-0.1 t). Slope of ln(y) versus t?
  reference_answer: -0.1.
  difficulty: 2
  format: numeric
  answer: -0.1
  tolerance: 0
- key: another-trace
  concept: log-plots
  kind: check
  dimension: application
  prompt: Why does exponential growth look straight on a log plot?
  reference_answer: The log turns the exponential into a linear function of time.
  difficulty: 2
  format: choice
  options:
  - text: Log turns exponential into a linear function
    correct: true
  - text: All growth looks straight on a log plot
    note: Only constant relative growth does.
  case_of: trace
- key: another-measure
  concept: log-plots
  kind: check
  dimension: application
  format: numeric
  prompt: y = e^(kt). Slope of ln(y)?
  answer: k
  tolerance: 0
  reference_answer: Slope is k.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: log-plots
  kind: check
  dimension: application
  prompt: What does the slope of the log plot equal?
  reference_answer: The continuous growth rate k.
  difficulty: 2
  format: choice
  options:
  - text: The continuous growth rate k
    correct: true
  - text: The initial amount
    note: Slope is the rate, not the start value.
  case_of: repair
- key: another-decision
  concept: log-plots
  kind: check
  dimension: application
  format: numeric
  prompt: y = e^(0.2 t). Slope of ln(y) versus t?
  answer: 0.2
  tolerance: 0
  reference_answer: ln(y) = 0.2 t; slope is 0.2.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: log-plots
  kind: check
  dimension: application
  prompt: Log plot is curved, not straight. Is the relative growth constant? (0 = no)
  reference_answer: No; constant relative growth is straight.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: new-case
- key: count
  concept: log-plots
  kind: end_check
  stage: recall
  dimension: recall
  prompt: y = e^(0.2 t). Slope of ln(y) versus t?
  reference_answer: ln(y) = 0.2 t; slope is 0.2.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0.2}}
- key: reason
  concept: log-plots
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What does the slope of the log plot equal?
  reference_answer: The continuous growth rate k.
  difficulty: 3
  format: choice
  options:
  - text: The continuous growth rate k
    correct: true
  - text: The initial amount
    note: Slope is the rate, not the start value.
- key: elsewhere
  concept: log-plots
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Log plot is curved, not straight. Is the relative growth constant? (0 = no)
  reference_answer: No; constant relative growth is straight.
  difficulty: 3
  format: numeric
  answer: 0
  tolerance: 0
- key: first
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  prompt: Why does exponential growth look straight on a log plot?
  reference_answer: The log turns the exponential into a linear function of time.
  difficulty: 2
  format: choice
  options:
  - text: Log turns exponential into a linear function
    correct: true
  - text: All growth looks straight on a log plot
    note: Only constant relative growth does.
- key: sequence
  concept: log-plots
  kind: end_check
  dimension: application
  format: order
  prompt: Put the log-plot idea in order.
  items:
  - Take the logarithm of the exponential
  - Get a linear function of time
  - The slope is the growth rate
  reference_answer: Take the logarithm of the exponential → Get a linear function of time → The slope is the growth rate
  difficulty: 2
  stage: apply
---

## Why growth becomes a straight line on a log plot {#prediction}
<!-- locator: Why growth becomes a straight line on a log plot -->
<!-- concept: log-plots -->
<!-- short -->

Why does exponential growth look straight on a log plot?

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: log-plots -->
<!-- short -->

Taking the logarithm of an exponential turns it into a straight line whose slope is the continuous growth rate.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: log-plots -->
<!-- short -->

**An AI says any curve looks straight on a log plot. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Only constant relative growth is straight on a log plot. The slope is the growth rate.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
A straight log plot means constant relative growth; the slope is k.

**Check your result.** Log plot is curved, not straight. Is the relative growth constant? 0. No; constant relative growth is straight.

## Why growth becomes a straight line on a log plot {#read}
<!-- locator: Full text -->

**Why does exponential growth look straight on a log plot?** The log turns the exponential into a linear function of time.

Taking the logarithm of an exponential turns it into a straight line whose slope is the continuous growth rate.

1. Take the logarithm of the exponential
2. Get a linear function of time
3. The slope is the growth rate

**y = e^(0.2 t). Slope of ln(y) versus t?** ln(y) = 0.2 t; slope is 0.2.

Only constant relative growth is straight on a log plot. The slope is the growth rate.

**What does the slope of the log plot equal?** The continuous growth rate k.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
