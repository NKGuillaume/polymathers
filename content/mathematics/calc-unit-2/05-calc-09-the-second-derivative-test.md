---
slug: calc-09-the-second-derivative-test
title: The second derivative test
objectives:
- How does the second derivative tell you min or max?
- When does the second derivative test fail?
concepts:
- second-derivative-test
exercises:
- key: trace
  concept: second-derivative-test
  kind: check
  dimension: application
  format: order
  prompt: Build the second derivative test steps in order.
  items:
  - Find the critical points
  - Evaluate the second derivative there
  - Positive means minimum, negative means maximum
  reference_answer: Find the critical points → Evaluate the second derivative there → Positive means minimum, negative means maximum
  difficulty: 2
- key: measure
  concept: second-derivative-test
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = x^2. Second derivative is? At the critical point it is a minimum if positive.
  answer: 2
  tolerance: 0
  reference_answer: Second derivative is 2, which is positive.
  difficulty: 2
- key: repair
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Zero second derivative means the test is inconclusive.
  difficulty: 2
  format: fix
  lines:
  - Positive second derivative means a local minimum
  - Zero second derivative always means a minimum
  - The test fails when the second derivative is zero
  wrong: 1
  fix: The test is inconclusive when the second derivative is zero
  decoys:
  - Ignore the second derivative
  replies:
  - piece: Ignore the second derivative
    note: The test uses it when it is nonzero.
- key: decision
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: Second derivative at a critical point is negative. What is it?
  reference_answer: A local maximum.
  difficulty: 2
  format: blanks
  text: It is a local {{maximum}}.
  decoys:
  - minimum
  replies:
  - piece: minimum
    note: Negative means concave down, a maximum.
- key: new-case
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: f(x) = x^3. Second derivative at 0 is 0. Is the test conclusive?
  reference_answer: No; the test is inconclusive.
  difficulty: 2
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes, it is a minimum
    note: Zero second derivative is inconclusive.
- key: another-trace
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: How does the second derivative tell you min or max?
  reference_answer: Positive means min, negative means max.
  difficulty: 2
  format: choice
  options:
  - text: Positive min, negative max
    correct: true
  - text: Always a minimum if critical
    note: Sign of the second derivative decides.
  case_of: trace
- key: another-measure
  concept: second-derivative-test
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = -x^2. Second derivative is?
  answer: -2
  tolerance: 0
  reference_answer: Second derivative is -2.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: Second derivative at a critical point is negative. What is it?
  reference_answer: A local maximum.
  difficulty: 2
  format: choice
  options:
  - text: A local maximum
    correct: true
  - text: A local minimum
    note: Negative means concave down, a maximum.
  case_of: repair
- key: another-decision
  concept: second-derivative-test
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = x^2. Second derivative is? At the critical point it is a minimum if positive.
  answer: 2
  tolerance: 0
  reference_answer: Second derivative is 2, which is positive.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: second-derivative-test
  kind: check
  dimension: application
  prompt: f(x) = x^4. Second derivative at 0 is 0. Is the test conclusive?
  reference_answer: No; inconclusive, though it is actually a minimum.
  difficulty: 2
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes
    note: Zero is inconclusive.
  case_of: new-case
- key: count
  concept: second-derivative-test
  kind: end_check
  stage: recall
  dimension: recall
  prompt: f(x) = x^2. Second derivative is? At the critical point it is a minimum if positive.
  reference_answer: Second derivative is 2, which is positive.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: second-derivative-test
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Second derivative at a critical point is negative. What is it?
  reference_answer: A local maximum.
  difficulty: 3
  format: choice
  options:
  - text: A local maximum
    correct: true
  - text: A local minimum
    note: Negative means concave down, a maximum.
- key: elsewhere
  concept: second-derivative-test
  kind: end_check
  stage: transfer
  dimension: application
  prompt: f(x) = x^4. Second derivative at 0 is 0. Is the test conclusive?
  reference_answer: No; inconclusive, though it is actually a minimum.
  difficulty: 3
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes
    note: Zero is inconclusive.
- key: first
  concept: second-derivative-test
  kind: end_check
  stage: apply
  dimension: application
  prompt: How does the second derivative tell you min or max?
  reference_answer: Positive means min, negative means max.
  difficulty: 2
  format: choice
  options:
  - text: Positive min, negative max
    correct: true
  - text: Always a minimum if critical
    note: Sign of the second derivative decides.
- key: sequence
  concept: second-derivative-test
  kind: end_check
  dimension: application
  format: order
  prompt: Put the second derivative test steps in order.
  items:
  - Find the critical points
  - Evaluate the second derivative there
  - Positive means minimum, negative means maximum
  reference_answer: Find the critical points → Evaluate the second derivative there → Positive means minimum, negative means maximum
  difficulty: 2
  stage: apply
---

## The second derivative test {#prediction}
<!-- locator: The second derivative test -->
<!-- concept: second-derivative-test -->
<!-- short -->

An AI says a zero second derivative means a minimum. What example breaks that?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: second-derivative-test -->
<!-- short -->

At a critical point, a positive second derivative means a local minimum; a negative one means a local maximum. Zero is inconclusive.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: second-derivative-test -->
<!-- short -->

**An AI says a zero second derivative means a minimum. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The test is inconclusive when the second derivative is zero. Zero is inconclusive.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Positive min, negative max; zero means check another way.

**Check your result.** f(x) = x^4. Second derivative at 0 is 0. Is the test conclusive? No. Zero is inconclusive.

## The second derivative test {#read}
<!-- locator: Full text -->

**How does the second derivative tell you min or max?** Positive means min, negative means max.

At a critical point, a positive second derivative means a local minimum; a negative one means a local maximum. Zero is inconclusive.

1. Find the critical points
2. Evaluate the second derivative there
3. Positive means minimum, negative means maximum

**f(x) = x^2. Second derivative is? At the critical point it is a minimum if positive.** Second derivative is 2, which is positive.

The test is inconclusive when the second derivative is zero. Zero is inconclusive.

**Second derivative at a critical point is negative. What is it?** A local maximum.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
