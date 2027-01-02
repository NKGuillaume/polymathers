---
slug: calc-24-log-loss
title: "Log loss: scoring confident mistakes"
objectives:
- Why does a confident wrong answer cost more than an uncertain one?
- How does log loss turn a probability into a score?
concepts:
- log-loss
exercises:
- key: trace
  concept: log-loss
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that score a confident mistake.
  items:
  - Read the probability the model assigned to the correct answer
  - Take the negative natural log of that probability
  - Compare a high probability that was wrong with a low one
  reference_answer: Read the probability on the correct answer, take negative ln, compare confident and uncertain misses.
  difficulty: 2
- key: measure
  concept: log-loss
  kind: check
  dimension: application
  format: numeric
  prompt: The model assigned probability 0.5 to the correct answer. Approximate negative ln of 0.5. (ln 2 is about 0.69)
  answer: 0.69
  tolerance: 0.05
  reference_answer: Negative ln of 0.5 is ln 2, about 0.69.
  difficulty: 2
- key: repair
  concept: log-loss
  kind: check
  dimension: application
  prompt: Find the faulty claim and replace it.
  reference_answer: A confident wrong answer is more expensive, not less.
  difficulty: 2
  format: fix
  lines:
  - Log loss is the negative log of the probability on the correct answer
  - A confident wrong answer is cheaper than an uncertain one
  - Probability near zero on the truth drives the loss toward infinity
  wrong: 1
  fix: A confident wrong answer is more expensive than an uncertain one
  decoys:
  - A confident wrong answer is cheaper than an uncertain one
  replies:
  - piece: A confident wrong answer is cheaper than an uncertain one
    note: Confidence on the wrong answer makes the log large.
- key: decision
  concept: log-loss
  kind: check
  dimension: application
  prompt: Which mistake should a scoring rule punish more?
  reference_answer: The model that was 99 percent sure and wrong.
  difficulty: 2
  format: blanks
  text: Punish the model that was {{99 percent sure and wrong}}.
  decoys:
  - 51 percent sure and wrong
  replies:
  - piece: 51 percent sure and wrong
    note: Near a coin flip, the log penalty stays small.
- key: new-case
  concept: log-loss
  kind: check
  dimension: application
  format: numeric
  prompt: Model assigns 0.1 to the correct class. Is the loss larger or smaller than for 0.5? Answer 1 for larger, 0 for smaller.
  answer: 1
  tolerance: 0
  reference_answer: Smaller probability on the truth means a larger negative log, so the loss is larger.
  difficulty: 2

- key: end-check
  concept: log-loss
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which miss costs more under log loss?
  format: choice
  options:
  - text: A 99 percent sure wrong answer
    correct: true
  - text: A 51 percent sure wrong answer
    note: Near a coin flip the penalty stays small.
  reference_answer: Confidence on the wrong answer is expensive.
  difficulty: 2
- key: log-loss-contrast
  concept: log-loss
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: For a correct class, which change reduces log loss?
  reference_answer: The negative logarithm decreases as probability rises.
  format: choice
  options:
  - text: Raise its assigned probability from 0.4 to 0.8
    correct: true
  - text: Lower its assigned probability from 0.4 to 0.2
    note: The negative logarithm decreases as probability rises.
- key: log-loss-field
  concept: log-loss
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: Two predictions incur losses of 0.4 and 1.6. What is the mean loss?
  reference_answer: Divide the combined loss of two by two predictions.
  format: numeric
  answer: 1.0
  tolerance: 0
- key: log-loss-practice
  concept: log-loss
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A correct class has probability one. What is its natural log loss?
  reference_answer: The natural log of one is zero.
  format: numeric
  answer: 0.0
  tolerance: 0
- key: log-loss-revisit
  concept: log-loss
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The natural log of the probability on the true class is minus three. What loss does the example
    contribute?
  reference_answer: Negate the logged probability.
  format: numeric
  answer: 3.0
  tolerance: 0
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: log-loss -->
<!-- short -->

An AI is 99 percent sure the answer is A. The answer is B. Another AI said 51 percent. Which one failed harder?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: log-loss -->
<!-- short -->

Log loss is the negative natural log of the probability assigned to the correct answer. A probability near 1 on the truth is cheap. A probability near 0 on the truth is expensive. Confidence on a wrong answer is not a small miss.

### Follow the rule
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: log-loss -->
<!-- short -->

**An AI writes: a confident wrong answer is cheaper because the model was decisive. Which scoring fact fails?**

Decisive and wrong is exactly what log loss punishes. Uncertainty keeps the penalty small.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: log-loss -->

Accuracy alone can hide this. A model that is right 90 percent of the time and wildly wrong on the rest can have worse log loss than a model that is modestly right more often. The score asks how the probability was spent, not only whether the top label matched.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: log-loss -->

What would a scoring rule that only counted right or wrong miss about a model that is almost always sure?
