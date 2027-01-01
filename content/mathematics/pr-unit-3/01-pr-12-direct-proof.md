---
slug: pr-12-direct-proof
title: Direct proof
objectives:
- What do you assume, and what do you reach?
- Where does a direct proof start?
concepts:
- direct-proof
exercises:
- key: trace
  concept: direct-proof
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Assume the start
  - Reason forward
  - Reach the end
  reference_answer: Assume the start → Reason forward → Reach the end
  difficulty: 2
- key: measure
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is if n is even then n squared is even. What do you assume? Answer 1 for n even."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: repair
  concept: direct-proof
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Assume the start"
  difficulty: 2
  format: fix
  lines:
  - "Assume the conclusion"
  - "Assume the start"
  - The rule still needs a check
  wrong: 0
  fix: "Assume the start"
  decoys:
  - "Assume both"
  replies:
  - piece: "Assume both"
    note: "An AI assumes the conclusion. Which step fails?"
- key: decision
  concept: direct-proof
  kind: check
  dimension: application
  prompt: "Where does a direct proof start?"
  reference_answer: "the hypothesis"
  difficulty: 2
  format: blanks
  text: "The answer is {{the hypothesis}}."
  decoys:
  - "the conclusion"
  replies:
  - piece: "the conclusion"
    note: "An AI assumes the conclusion. Which step fails?"
- key: new-case
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is if it rains then the ground is wet. What do you assume? Answer 1 for rain."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: another-trace
  concept: direct-proof
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "You must show that an even number has an even square. Which do you assume?"
  reference_answer: "The number is even"
  difficulty: 2
  options:
  - text: "The number is even"
    correct: true
  - text: "The square is even"
    note: "An AI assumes the conclusion. Which step fails?"
- key: another-measure
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Claim is if n is even then n squared is even. What do you assume? Answer 1 for n even."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: another-repair
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Claim is if it rains then the ground is wet. What do you assume? Answer 1 for rain."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: another-decision
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Claim is if it rains then the ground is wet. What do you assume? Answer 1 for rain."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: another-new-case
  concept: direct-proof
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Claim is if it rains then the ground is wet. What do you assume? Answer 1 for rain."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: count
  concept: direct-proof
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Assume n even. Answer 1."
  reference_answer: "Assume the start."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: direct-proof
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which start is a direct proof?"
  reference_answer: "You reach the end. You do not assume it."
  difficulty: 2
  format: choice
  options:
  - text: "Assume the hypothesis"
    correct: true
  - text: "Assume the conclusion"
    note: "You reach the end. You do not assume it."
- key: elsewhere
  concept: direct-proof
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Claim is if it rains then the ground is wet. What do you assume? Answer 1 for rain."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the start."
  difficulty: 2
- key: first
  concept: direct-proof
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Show that a multiple of 4 is even. Which do you assume?"
  reference_answer: "Assume the start."
  difficulty: 2
  format: choice
  options:
  - text: "It is a multiple of 4"
    correct: true
  - text: "It is even"
    note: "Assume the start."
- key: sequence
  concept: direct-proof
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Assume the start
  - Reason forward
  - Reach the end
  reference_answer: Assume the start → Reason forward → Reach the end
  difficulty: 2
  stage: apply
---

## Direct proof {#prediction}
<!-- locator: Direct proof -->
<!-- concept: direct-proof -->
<!-- short -->

An AI wants to prove if the tests pass then the build is safe. Where does it start?

### Try it
An AI wants to prove if the tests pass then the build is safe. Where does it start?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: direct-proof -->
<!-- short -->

A direct proof assumes the start and reasons to the end. You do not assume the end.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: direct-proof -->
<!-- short -->

**An AI assumes the conclusion. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Assume the hypothesis. The conclusion is what you reach, not what you assume.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you assume if the claim were if the build is safe then the tests passed?

## Direct proof {#read}
<!-- locator: Full text -->

**An AI wants to prove if the tests pass then the build is safe. Where does it start?** A direct proof assumes the start and reasons to the end. You do not assume the end.

1. Assume the start
2. Reason forward
3. Reach the end

**Claim is if n is even then n squared is even. What do you assume? Answer 1 for n even.** Assume the start.

Assume the hypothesis. The conclusion is what you reach, not what you assume.

**Where does a direct proof start?** the hypothesis

### Compare the outcomes
Assuming the square is even is assuming the end. The proof starts from n being even.

**Watch for this mistake.** An AI assumes the conclusion. Which step fails?

**Think back.** What would you assume if the claim were if the build is safe then the tests passed?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
