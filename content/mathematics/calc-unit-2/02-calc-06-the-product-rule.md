---
slug: calc-06-the-product-rule
title: The product rule
objectives:
- How do you differentiate a product of two functions?
- Which term is missing if you only multiply the derivatives?
concepts:
- product-rule
exercises:
- key: trace
  concept: product-rule
  kind: check
  dimension: application
  format: order
  prompt: Build the product rule steps in order.
  items:
  - Take the derivative of the first and keep the second
  - Keep the first and take the derivative of the second
  - Add the two terms
  reference_answer: Take the derivative of the first and keep the second → Keep the first and take the derivative of the second → Add the two terms
  difficulty: 2
- key: measure
  concept: product-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of x * e^x at x=0?
  answer: 1
  tolerance: 0
  reference_answer: e^x + x e^x at 0 is 1 + 0 = 1.
  difficulty: 2
- key: repair
  concept: product-rule
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The product rule has two terms, not one.
  difficulty: 2
  format: fix
  lines:
  - "Product rule: (uv)' = u'v + uv'"
  - Derivative of a product is just the product of the derivatives
  - Both terms are required
  wrong: 1
  fix: Derivative of a product is u'v + uv'
  decoys:
  - Only the first term matters
  replies:
  - piece: Only the first term matters
    note: Both terms are required.
- key: decision
  concept: product-rule
  kind: check
  dimension: application
  prompt: Which expression is the derivative of x * sin(x)?
  reference_answer: sin(x) + x cos(x).
  difficulty: 2
  format: blanks
  text: The derivative is {{sin(x) + x cos(x)}}.
  decoys:
  - cos(x) only
  replies:
  - piece: cos(x) only
    note: That misses the product rule terms.
- key: new-case
  concept: product-rule
  kind: check
  dimension: application
  prompt: Derivative of x^2 * cos(x) at x=0?
  reference_answer: 2x cos(x) - x^2 sin(x) at 0 is 0.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: another-trace
  concept: product-rule
  kind: check
  dimension: application
  prompt: How do you differentiate a product of two functions?
  reference_answer: u'v + uv'.
  difficulty: 2
  format: choice
  options:
  - text: u'v + uv'
    correct: true
  - text: u' * v'
    note: That misses a term.
  case_of: trace
- key: another-measure
  concept: product-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of 2x * x at x=1?
  answer: 4
  tolerance: 0
  reference_answer: 2x + 2x = 4x at 1 is 4.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: product-rule
  kind: check
  dimension: application
  prompt: Which expression is the derivative of x * sin(x)?
  reference_answer: sin(x) + x cos(x).
  difficulty: 2
  format: choice
  options:
  - text: sin(x) + x cos(x)
    correct: true
  - text: cos(x) only
    note: That misses the product rule terms.
  case_of: repair
- key: another-decision
  concept: product-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of x * e^x at x=0?
  answer: 1
  tolerance: 0
  reference_answer: e^x + x e^x at 0 is 1 + 0 = 1.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: product-rule
  kind: check
  dimension: application
  prompt: Derivative of (x+1)(x-1) at x=2?
  reference_answer: Expand or product rule; 2x at 2 is 4.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: new-case
- key: count
  concept: product-rule
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Derivative of x * e^x at x=0?
  reference_answer: e^x + x e^x at 0 is 1 + 0 = 1.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: product-rule
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which expression is the derivative of x * sin(x)?
  reference_answer: sin(x) + x cos(x).
  difficulty: 3
  format: choice
  options:
  - text: sin(x) + x cos(x)
    correct: true
  - text: cos(x) only
    note: That misses the product rule terms.
- key: elsewhere
  concept: product-rule
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Derivative of (x+1)(x-1) at x=2?
  reference_answer: Expand or product rule; 2x at 2 is 4.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
- key: first
  concept: product-rule
  kind: end_check
  stage: apply
  dimension: application
  prompt: How do you differentiate a product of two functions?
  reference_answer: u'v + uv'.
  difficulty: 2
  format: choice
  options:
  - text: u'v + uv'
    correct: true
  - text: u' * v'
    note: That misses a term.
- key: sequence
  concept: product-rule
  kind: end_check
  dimension: application
  format: order
  prompt: Put the product rule steps in order.
  items:
  - Take the derivative of the first and keep the second
  - Keep the first and take the derivative of the second
  - Add the two terms
  reference_answer: Take the derivative of the first and keep the second → Keep the first and take the derivative of the second → Add the two terms
  difficulty: 2
  stage: apply
---

## The product rule {#prediction}
<!-- locator: The product rule -->
<!-- concept: product-rule -->
<!-- short -->

An AI says the derivative of x sin(x) is cos(x). What did it leave out?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: product-rule -->
<!-- short -->

The product rule is (uv)' = u'v + uv'. Both terms are required.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: product-rule -->
<!-- short -->

**An AI says the derivative of x sin(x) is cos(x). Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Derivative of a product is u'v + uv'. Both terms are required.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Never multiply the derivatives alone.

**Check your result.** Derivative of (x+1)(x-1) at x=2? 4. Expand or product rule; 2x at 2 is 4.

## The product rule {#read}
<!-- locator: Full text -->

**How do you differentiate a product of two functions?** u'v + uv'.

The product rule is (uv)' = u'v + uv'. Both terms are required.

1. Take the derivative of the first and keep the second
2. Keep the first and take the derivative of the second
3. Add the two terms

**Derivative of x * e^x at x=0?** e^x + x e^x at 0 is 1 + 0 = 1.

Derivative of a product is u'v + uv'. Both terms are required.

**Which expression is the derivative of x * sin(x)?** sin(x) + x cos(x).

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
