---
slug: calc-14-choosing-a-step-size
title: Choosing a step size
objectives:
- What happens if the step is too large or too small?
- Which step size keeps the loss decreasing?
concepts:
- step-size
exercises:
- key: trace
  concept: step-size
  kind: check
  dimension: application
  format: order
  prompt: Build the check for a step size in order.
  items:
  - Try a step
  - Compute the new loss
  - Accept only if the loss fell
  reference_answer: Try a step → Compute the new loss → Accept only if the loss fell
  difficulty: 2
- key: measure
  concept: step-size
  kind: check
  dimension: application
  format: numeric
  prompt: Step size 2 on a quadratic with curvature 1. Does it overshoot? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: Step larger than 1/curvature overshoots.
  difficulty: 2
- key: repair
  concept: step-size
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: A step that increases the loss is too large.
  difficulty: 2
  format: fix
  lines:
  - Too small a step moves slowly
  - Any step size is fine
  - Reject a step that raises the loss
  wrong: 1
  fix: Step size must be chosen carefully
  decoys:
  - Always take the largest step
  replies:
  - piece: Always take the largest step
    note: Too large overshoots.
- key: decision
  concept: step-size
  kind: check
  dimension: application
  prompt: Which step size is safer for a first try?
  reference_answer: A small step that still decreases the loss.
  difficulty: 2
  format: blanks
  text: Start with a {{small}} step.
  decoys:
  - huge
  replies:
  - piece: huge
    note: Huge steps often overshoot.
- key: new-case
  concept: step-size
  kind: check
  dimension: application
  prompt: Loss was 5, after step of size 1 it is 6. Accept the step? (0 = no)
  reference_answer: No; loss increased.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: another-trace
  concept: step-size
  kind: check
  dimension: application
  prompt: What happens if the step is too large or too small?
  reference_answer: Too large overshoots; too small is slow.
  difficulty: 2
  format: choice
  options:
  - text: Too large overshoots; too small is slow
    correct: true
  - text: Size never matters
    note: Size controls stability and speed.
  case_of: trace
- key: another-measure
  concept: step-size
  kind: check
  dimension: application
  format: numeric
  prompt: Loss was 10, after step it is 9. Accept? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: Loss fell, so accept.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: step-size
  kind: check
  dimension: application
  prompt: Which step size is safer for a first try?
  reference_answer: A small step that still decreases the loss.
  difficulty: 2
  format: choice
  options:
  - text: A small step that decreases the loss
    correct: true
  - text: The largest possible step
    note: Largest often overshoots.
  case_of: repair
- key: another-decision
  concept: step-size
  kind: check
  dimension: application
  format: numeric
  prompt: Step size 2 on a quadratic with curvature 1. Does it overshoot? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: Step larger than 1/curvature overshoots.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: step-size
  kind: check
  dimension: application
  prompt: Loss was 3, after tiny step it is 3.001. Accept? (0 = no)
  reference_answer: No; loss increased slightly.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: new-case
- key: count
  concept: step-size
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Loss was 5, after step of size 1 it is 6. Accept the step? (0 = no)
  reference_answer: No; loss increased.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0}}
- key: reason
  concept: step-size
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which step size is safer for a first try?
  reference_answer: A small step that still decreases the loss.
  difficulty: 3
  format: choice
  options:
  - text: A small step that decreases the loss
    correct: true
  - text: The largest possible step
    note: Largest often overshoots.
- key: elsewhere
  concept: step-size
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Loss was 3, after tiny step it is 3.001. Accept? (0 = no)
  reference_answer: No; loss increased slightly.
  difficulty: 3
  format: numeric
  answer: 0
  tolerance: 0
- key: first
  concept: step-size
  kind: end_check
  stage: apply
  dimension: application
  prompt: What happens if the step is too large or too small?
  reference_answer: Too large overshoots; too small is slow.
  difficulty: 2
  format: choice
  options:
  - text: Too large overshoots; too small is slow
    correct: true
  - text: Size never matters
    note: Size controls stability and speed.
- key: sequence
  concept: step-size
  kind: end_check
  dimension: application
  format: order
  prompt: Put the check for a step size in order.
  items:
  - Try a step
  - Compute the new loss
  - Accept only if the loss fell
  reference_answer: Try a step → Compute the new loss → Accept only if the loss fell
  difficulty: 2
  stage: apply
---

## Choosing a step size {#prediction}
<!-- locator: Choosing a step size -->
<!-- concept: step-size -->
<!-- short -->

An AI halves the step every time the loss rises. What would show the step is still too large?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: step-size -->
<!-- short -->

A step that is too large overshoots and can increase the loss. A step that is too small moves slowly. Accept a step only if the loss falls.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: step-size -->
<!-- short -->

**An AI says any step size is fine. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Reject a step that raises the loss. Too large overshoots.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Accept a step only if the loss falls.

**Check your result.** Loss was 3, after tiny step it is 3.001. Accept? 0. No; loss increased slightly.

## Choosing a step size {#read}
<!-- locator: Full text -->

**What happens if the step is too large or too small?** Too large overshoots; too small is slow.

A step that is too large overshoots and can increase the loss. A step that is too small moves slowly. Accept a step only if the loss falls.

1. Try a step
2. Compute the new loss
3. Accept only if the loss fell

**Loss was 5, after step of size 1 it is 6. Accept the step?** No; loss increased.

Reject a step that raises the loss. Too large overshoots.

**Which step size is safer for a first try?** A small step that still decreases the loss.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
