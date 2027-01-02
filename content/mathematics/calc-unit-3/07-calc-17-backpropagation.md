---
slug: calc-17-backpropagation
title: Backpropagation
objectives:
- How does the error flow backward through a network?
- Which chain rule multiplies the shares?
concepts:
- backpropagation
exercises:
- key: trace
  concept: backpropagation
  kind: check
  dimension: application
  format: order
  prompt: Build the backpropagation steps in order.
  items:
  - Compute the loss at the output
  - Multiply by the local derivative of each layer going backward
  - Arrive at the partial for each weight
  reference_answer: Compute the loss at the output → Multiply by the local derivative of each layer going backward → Arrive at the partial for each weight
  difficulty: 2
- key: measure
  concept: backpropagation
  kind: check
  dimension: application
  format: numeric
  prompt: Output error is 2, local derivative is 0.5. Gradient for that weight?
  answer: 1
  tolerance: 0
  reference_answer: 2 * 0.5 = 1.
  difficulty: 2
- key: repair
  concept: backpropagation
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Backpropagation multiplies the chain rule factors going backward.
  difficulty: 2
  format: fix
  lines:
  - Error flows backward through the layers
  - Add the local derivatives instead of multiplying
  - Chain rule multiplies the factors
  wrong: 1
  fix: Chain rule multiplies the factors going backward
  decoys:
  - Compute forward only
  replies:
  - piece: Compute forward only
    note: Gradients need the backward pass.
- key: decision
  concept: backpropagation
  kind: check
  dimension: application
  prompt: Which rule chains the shares through the layers?
  reference_answer: The chain rule, applied backward.
  difficulty: 2
  format: blanks
  text: The {{chain rule}} applied backward.
  decoys:
  - product rule only
  replies:
  - piece: product rule only
    note: Composition needs the chain rule.
- key: new-case
  concept: backpropagation
  kind: check
  dimension: application
  prompt: Error 4, first local derivative 0.5, second 2. Final gradient?
  reference_answer: 4 * 0.5 * 2 = 4.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: backpropagation
  kind: check
  dimension: application
  prompt: How does the error flow backward through a network?
  reference_answer: By multiplying local derivatives going backward.
  difficulty: 2
  format: choice
  options:
  - text: By multiplying local derivatives going backward
    correct: true
  - text: By adding them
    note: Chain rule multiplies.
  case_of: trace
- key: another-measure
  concept: backpropagation
  kind: check
  dimension: application
  format: numeric
  prompt: Error 3, local derivative 1. Gradient?
  answer: 3
  tolerance: 0
  reference_answer: 3 * 1 = 3.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: backpropagation
  kind: check
  dimension: application
  prompt: Which rule chains the shares through the layers?
  reference_answer: The chain rule, applied backward.
  difficulty: 2
  format: choice
  options:
  - text: The chain rule applied backward
    correct: true
  - text: The product rule only
    note: Composition needs the chain rule.
  case_of: repair
- key: another-decision
  concept: backpropagation
  kind: check
  dimension: application
  format: numeric
  prompt: Output error is 2, local derivative is 0.5. Gradient for that weight?
  answer: 1
  tolerance: 0
  reference_answer: 2 * 0.5 = 1.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: backpropagation
  kind: check
  dimension: application
  prompt: Error 1, two local derivatives of 0.5 each. Final gradient?
  reference_answer: 1 * 0.5 * 0.5 = 0.25.
  difficulty: 2
  format: numeric
  answer: 0.25
  tolerance: 0
  case_of: new-case
- key: count
  concept: backpropagation
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Output error is 2, local derivative is 0.5. Gradient for that weight?
  reference_answer: 2 * 0.5 = 1.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: backpropagation
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which rule chains the shares through the layers?
  reference_answer: The chain rule, applied backward.
  difficulty: 3
  format: choice
  options:
  - text: The chain rule applied backward
    correct: true
  - text: The product rule only
    note: Composition needs the chain rule.
- key: elsewhere
  concept: backpropagation
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Error 1, two local derivatives of 0.5 each. Final gradient?
  reference_answer: 1 * 0.5 * 0.5 = 0.25.
  difficulty: 3
  format: numeric
  answer: 0.25
  tolerance: 0
- key: first
  concept: backpropagation
  kind: end_check
  stage: apply
  dimension: application
  prompt: How does the error flow backward through a network?
  reference_answer: By multiplying local derivatives going backward.
  difficulty: 2
  format: choice
  options:
  - text: By multiplying local derivatives going backward
    correct: true
  - text: By adding them
    note: Chain rule multiplies.
- key: sequence
  concept: backpropagation
  kind: end_check
  dimension: application
  format: order
  prompt: Put the backpropagation steps in order.
  items:
  - Compute the loss at the output
  - Multiply by the local derivative of each layer going backward
  - Arrive at the partial for each weight
  reference_answer: Compute the loss at the output → Multiply by the local derivative of each layer going backward → Arrive at the partial for each weight
  difficulty: 2
  stage: apply
---

## Backpropagation {#prediction}
<!-- locator: Backpropagation -->
<!-- concept: backpropagation -->
<!-- short -->

An AI multiplies the output error by every local derivative in the wrong order. Which product fails first?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: backpropagation -->
<!-- short -->

Backpropagation applies the chain rule backward: multiply the output error by each layer’s local derivative to get the partial for every weight.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: backpropagation -->
<!-- short -->

**An AI says to add the local derivatives going backward. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Chain rule multiplies the factors going backward. Gradients need the backward pass.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Multiply the local derivatives going backward.

**Check your result.** Error 1, two local derivatives of 0.5 each. Final gradient? 0.25. 1 * 0.5 * 0.5 = 0.25.

## Backpropagation {#read}
<!-- locator: Full text -->

**How does the error flow backward through a network?** By multiplying local derivatives going backward.

Backpropagation applies the chain rule backward: multiply the output error by each layer’s local derivative to get the partial for every weight.

1. Compute the loss at the output
2. Multiply by the local derivative of each layer going backward
3. Arrive at the partial for each weight

**Output error is 2, local derivative is 0.5. Gradient for that weight?** 2 * 0.5 = 1.

Chain rule multiplies the factors going backward. Gradients need the backward pass.

**Which rule chains the shares through the layers?** The chain rule, applied backward.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
