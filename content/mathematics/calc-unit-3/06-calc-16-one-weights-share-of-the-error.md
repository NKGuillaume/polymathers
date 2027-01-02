---
slug: calc-16-one-weights-share-of-the-error
title: One weight’s share of the error
objectives:
- How much of the error does one weight control?
- Which partial shows a weight’s share?
concepts:
- weight-share
exercises:
- key: trace
  concept: weight-share
  kind: check
  dimension: application
  format: order
  prompt: Build the steps to find one weight’s share in order.
  items:
  - Hold every other weight fixed
  - Take the partial of the loss with respect to this weight
  - That partial is the weight’s share of the error
  reference_answer: Hold every other weight fixed → Take the partial of the loss with respect to this weight → That partial is the weight’s share of the error
  difficulty: 2
- key: measure
  concept: weight-share
  kind: check
  dimension: application
  format: numeric
  prompt: Loss = (w1 + w2 - 3)^2. Partial with respect to w1 at (1,1)?
  answer: -2
  tolerance: 0
  reference_answer: 2(w1 + w2 - 3)*1 at (1,1) is 2(-1) = -2.
  difficulty: 2
- key: repair
  concept: weight-share
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: One weight’s share is its partial of the loss.
  difficulty: 2
  format: fix
  lines:
  - Partial of the loss with respect to the weight
  - Every weight shares the error equally
  - Different weights can have different shares
  wrong: 2
  fix: One weight’s share is its partial of the loss
  decoys:
  - Ignore the partial
  replies:
  - piece: Ignore the partial
    note: The partial is the share.
- key: decision
  concept: weight-share
  kind: check
  dimension: application
  prompt: Which quantity is one weight’s share of the error?
  reference_answer: The partial of the loss with respect to that weight.
  difficulty: 2
  format: blanks
  text: The {{partial of the loss}} with respect to the weight.
  decoys:
  - total loss
  replies:
  - piece: total loss
    note: The total is shared among the weights.
- key: new-case
  concept: weight-share
  kind: check
  dimension: application
  prompt: Loss = w^2. Partial with respect to w at w=3?
  reference_answer: 2w at 3 is 6.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: another-trace
  concept: weight-share
  kind: check
  dimension: application
  prompt: How much of the error does one weight control?
  reference_answer: Its partial of the loss.
  difficulty: 2
  format: choice
  options:
  - text: Its partial of the loss
    correct: true
  - text: The total loss divided by the number of weights
    note: Shares need not be equal.
  case_of: trace
- key: another-measure
  concept: weight-share
  kind: check
  dimension: application
  format: numeric
  prompt: Loss = (2w - 4)^2. Partial with respect to w at w=1?
  answer: -8
  tolerance: 0
  reference_answer: 2(2w-4)*2 at 1 is 2(-2)*2 = -8.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: weight-share
  kind: check
  dimension: application
  prompt: Which quantity is one weight’s share of the error?
  reference_answer: The partial of the loss with respect to that weight.
  difficulty: 2
  format: choice
  options:
  - text: The partial of the loss with respect to that weight
    correct: true
  - text: The total loss
    note: The total is shared among the weights.
  case_of: repair
- key: another-decision
  concept: weight-share
  kind: check
  dimension: application
  format: numeric
  prompt: Loss = (w1 + w2 - 3)^2. Partial with respect to w1 at (1,1)?
  answer: -2
  tolerance: 0
  reference_answer: 2(w1 + w2 - 3)*1 at (1,1) is 2(-1) = -2.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: weight-share
  kind: check
  dimension: application
  prompt: Loss = w1 * w2. Partial with respect to w1 at (2,3)?
  reference_answer: w2 at (2,3) is 3.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: weight-share
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Loss = (w1 + w2 - 3)^2. Partial with respect to w1 at (1,1)?
  reference_answer: 2(w1 + w2 - 3)*1 at (1,1) is 2(-1) = -2.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{-2}}
- key: reason
  concept: weight-share
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which quantity is one weight’s share of the error?
  reference_answer: The partial of the loss with respect to that weight.
  difficulty: 3
  format: choice
  options:
  - text: The partial of the loss with respect to that weight
    correct: true
  - text: The total loss
    note: The total is shared among the weights.
- key: elsewhere
  concept: weight-share
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Loss = w1 * w2. Partial with respect to w1 at (2,3)?
  reference_answer: w2 at (2,3) is 3.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: weight-share
  kind: end_check
  stage: apply
  dimension: application
  prompt: How much of the error does one weight control?
  reference_answer: Its partial of the loss.
  difficulty: 2
  format: choice
  options:
  - text: Its partial of the loss
    correct: true
  - text: The total loss divided by the number of weights
    note: Shares need not be equal.
- key: sequence
  concept: weight-share
  kind: end_check
  dimension: application
  format: order
  prompt: Put the steps to find one weight’s share in order.
  items:
  - Hold every other weight fixed
  - Take the partial of the loss with respect to this weight
  - That partial is the weight’s share of the error
  reference_answer: Hold every other weight fixed → Take the partial of the loss with respect to this weight → That partial is the weight’s share of the error
  difficulty: 2
  stage: apply
---

## One weight’s share of the error {#prediction}
<!-- locator: One weight’s share of the error -->
<!-- concept: weight-share -->
<!-- short -->

An AI says one weight owns the whole error. What would show the error is shared?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: weight-share -->
<!-- short -->

One weight’s share of the error is the partial derivative of the loss with respect to that weight, holding the others fixed.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: weight-share -->
<!-- short -->

**An AI says every weight shares the error equally. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
One weight’s share is its partial of the loss. Different weights can have different shares.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Compute the partial of the loss with respect to each weight.

**Check your result.** Loss = w1 * w2. Partial with respect to w1 at (2,3)? 3. w2 at (2,3) is 3.

## One weight’s share of the error {#read}
<!-- locator: Full text -->

**How much of the error does one weight control?** Its partial of the loss.

One weight’s share of the error is the partial derivative of the loss with respect to that weight, holding the others fixed.

1. Hold every other weight fixed
2. Take the partial of the loss with respect to this weight
3. That partial is the weight’s share of the error

**Loss = (w1 + w2 - 3)^2. Partial with respect to w1 at (1,1)?** 2(w1 + w2 - 3)*1 at (1,1) is 2(-1) = -2.

One weight’s share is its partial of the loss. Different weights can have different shares.

**Which quantity is one weight’s share of the error?** The partial of the loss with respect to that weight.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
