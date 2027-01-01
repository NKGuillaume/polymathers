---
slug: calc-23-why-e-shows-up
title: Why e shows up
objectives:
- Why does the number e appear in continuous growth?
- Which base makes the derivative equal the function itself?
concepts:
- number-e
exercises:
- key: trace
  concept: number-e
  kind: check
  dimension: application
  format: order
  prompt: Build why e appears in order.
  items:
  - Continuous compounding limit is (1 + 1/n)^n
  - The limit equals e
  - e is the base whose derivative equals itself
  reference_answer: Continuous compounding limit is (1 + 1/n)^n → The limit equals e → e is the base whose derivative equals itself
  difficulty: 2
- key: measure
  concept: number-e
  kind: check
  dimension: application
  format: numeric
  prompt: Approximate e as (1 + 1/100)^100. Roughly?
  answer: 2.704
  tolerance: 0.01
  reference_answer: About 2.7048.
  difficulty: 2
- key: repair
  concept: number-e
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: e is the unique base whose derivative equals the function.
  difficulty: 2
  format: fix
  lines:
  - Derivative of e^x is e^x
  - Derivative of 2^x is 2^x
  - Only base e has derivative equal to itself
  wrong: 2
  fix: Only base e has derivative equal to itself
  decoys:
  - Any base works
  replies:
  - piece: Any base works
    note: Only e has that property.
- key: decision
  concept: number-e
  kind: check
  dimension: application
  prompt: Which base makes the derivative equal the function itself?
  reference_answer: The base e.
  difficulty: 2
  format: blanks
  text: The base {{e}}.
  decoys:
  - 10
  replies:
  - piece: 10
    note: Derivative of 10^x is not 10^x.
- key: new-case
  concept: number-e
  kind: check
  dimension: application
  prompt: Derivative of e^(2x) at x=0?
  reference_answer: 2 e^(2x) at 0 is 2.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: number-e
  kind: check
  dimension: application
  prompt: Why does the number e appear in continuous growth?
  reference_answer: It is the limit of continuous compounding and the base whose derivative equals itself.
  difficulty: 2
  format: choice
  options:
  - text: Limit of continuous compounding and derivative equals itself
    correct: true
  - text: It is an arbitrary choice
    note: e is forced by the continuous limit.
  case_of: trace
- key: another-measure
  concept: number-e
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of e^x at x=0?
  answer: 1
  tolerance: 0
  reference_answer: e^0 = 1.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: number-e
  kind: check
  dimension: application
  prompt: Which base makes the derivative equal the function itself?
  reference_answer: The base e.
  difficulty: 2
  format: choice
  options:
  - text: The base e
    correct: true
  - text: The base 10
    note: Derivative of 10^x is not 10^x.
  case_of: repair
- key: another-decision
  concept: number-e
  kind: check
  dimension: application
  format: numeric
  prompt: Approximate e as (1 + 1/100)^100. Roughly?
  answer: 2.704
  tolerance: 0.01
  reference_answer: About 2.7048.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: number-e
  kind: check
  dimension: application
  prompt: Derivative of e^(kx) at x=0?
  reference_answer: k.
  difficulty: 2
  format: numeric
  answer: k
  tolerance: 0
  case_of: new-case
- key: count
  concept: number-e
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Derivative of e^x at x=0?
  reference_answer: e^0 = 1.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: number-e
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which base makes the derivative equal the function itself?
  reference_answer: The base e.
  difficulty: 3
  format: choice
  options:
  - text: The base e
    correct: true
  - text: The base 10
    note: Derivative of 10^x is not 10^x.
- key: elsewhere
  concept: number-e
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Derivative of e^(kx) at x=0?
  reference_answer: k.
  difficulty: 3
  format: numeric
  answer: k
  tolerance: 0
- key: first
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  prompt: Why does the number e appear in continuous growth?
  reference_answer: It is the limit of continuous compounding and the base whose derivative equals itself.
  difficulty: 2
  format: choice
  options:
  - text: Limit of continuous compounding and derivative equals itself
    correct: true
  - text: It is an arbitrary choice
    note: e is forced by the continuous limit.
- key: sequence
  concept: number-e
  kind: end_check
  dimension: application
  format: order
  prompt: Put why e appears in order.
  items:
  - Continuous compounding limit is (1 + 1/n)^n
  - The limit equals e
  - e is the base whose derivative equals itself
  reference_answer: Continuous compounding limit is (1 + 1/n)^n → The limit equals e → e is the base whose derivative equals itself
  difficulty: 2
  stage: apply
---

## Why e shows up {#prediction}
<!-- locator: Why e shows up -->
<!-- concept: number-e -->
<!-- short -->

Why does the number e appear in continuous growth?

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: number-e -->
<!-- short -->

The number e is the limit of continuous compounding (1 + 1/n)^n. It is the unique base whose derivative equals the function itself.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: number-e -->
<!-- short -->

**An AI says the derivative of 2^x equals 2^x. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Only base e has derivative equal to itself. The derivative of 2^x is not 2^x.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
e is forced by continuous compounding and by the derivative property.

**Check your result.** Derivative of e^(kx) at x=0? k. k e^(kx) at 0 is k.

## Why e shows up {#read}
<!-- locator: Full text -->

**Why does the number e appear in continuous growth?** It is the limit of continuous compounding and the base whose derivative equals itself.

The number e is the limit of continuous compounding (1 + 1/n)^n. It is the unique base whose derivative equals the function itself.

1. Continuous compounding limit is (1 + 1/n)^n
2. The limit equals e
3. e is the base whose derivative equals itself

**Derivative of e^x at x=0?** e^0 = 1.

Only base e has derivative equal to itself. The derivative of 2^x is not 2^x.

**Which base makes the derivative equal the function itself?** The base e.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
