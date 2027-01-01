---
slug: calc-capstone
title: 'Capstone: A tiny model whose training does not work'
objectives:
- What would show that training has stopped fitting the data?
- Which part of the failure can you check, and which part stays with a person?
concepts:
- log-loss
- growth-limits
- differential-equations
exercises:
- key: field-01
  concept: log-loss
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Training loss looks small, but the model is 99 percent sure on cases it gets wrong. Which score is hiding the problem?
  options:
  - text: Accuracy alone
    correct: true
  - text: Log loss
    note: Log loss is exactly what makes confident mistakes expensive.
  reference_answer: Accuracy can look fine while log loss shows the confident misses.
  difficulty: 3
- key: field-02
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The training curve is still exponential, and the forecast says the model will be perfect next week. What assumption has failed?
  options:
  - text: That improvement can continue without a ceiling
    correct: true
  - text: That the learning rate was ever positive
    note: Early improvement can be real. The ceiling is the missing check.
  reference_answer: A pure exponential has no ceiling. Training improvement does.
  difficulty: 3
- key: field-03
  concept: differential-equations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The update rule says the loss should fall in proportion to the gradient. The loss rises. Which check fails first?
  options:
  - text: The step is moving against the gradient
    correct: true
  - text: The coffee in the room is cold
    note: The room temperature is not the training rule.
  reference_answer: If the loss rises, the step is not following the descent rule.
  difficulty: 3
---

## The model {#prediction}
<!-- locator: The model -->
<!-- concept: log-loss -->
<!-- short -->

Training says it is done. The model is sure and wrong. What would you check before you ship it?

## What you keep {#principle}
<!-- locator: What you keep -->
<!-- concept: growth-limits -->
<!-- short -->

Hand the loss curve to an AI. Keep the decision about whether a ceiling has been hit, and who signs off on shipping.

## Read {#read}
<!-- locator: Read -->
<!-- concept: log-loss -->

A small training loss is not proof the model is ready. Check the confident mistakes, then decide who signs off.
