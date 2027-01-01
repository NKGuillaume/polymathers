---
slug: pr-18-induction
title: Induction
objectives:
- What is the first case?
- What does the step reach?
concepts:
- mathematical-induction
exercises:
- key: trace
  concept: mathematical-induction
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Prove the first case
  - Prove the step
  - Conclude it holds for every case
  reference_answer: Prove the first case → Prove the step → Conclude it holds for every case
  difficulty: 2
- key: measure
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "First case is 1, step adds 1. Does it reach 4? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "1, 2, 3, 4."
  difficulty: 2
- key: repair
  concept: mathematical-induction
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "You need a first case and a step"
  difficulty: 2
  format: fix
  lines:
  - "The first case is enough"
  - "You need a first case and a step"
  - The rule still needs a check
  wrong: 0
  fix: "You need a first case and a step"
  decoys:
  - "The step can skip"
  replies:
  - piece: "The step can skip"
    note: "An AI skips the step. Which step fails?"
- key: decision
  concept: mathematical-induction
  kind: check
  dimension: application
  prompt: "What carries the claim forward?"
  reference_answer: "the step"
  difficulty: 2
  format: blanks
  text: "The answer is {{the step}}."
  decoys:
  - "the first case alone"
  replies:
  - piece: "the first case alone"
    note: "An AI skips the step. Which step fails?"
- key: new-case
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "First case 0, step adds 1. Does it reach 3? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0, 1, 2, 3."
  difficulty: 2
- key: another-trace
  concept: mathematical-induction
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A claim is proved for an empty list only. Which piece is missing?"
  reference_answer: "The step to the next size"
  difficulty: 2
  options:
  - text: "The step to the next size"
    correct: true
  - text: "The first case"
    note: "An AI skips the step. Which step fails?"
- key: another-measure
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. First case is 1, step adds 1. Does it reach 4? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "1, 2, 3, 4."
  difficulty: 2
- key: another-repair
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. First case 0, step adds 1. Does it reach 3? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0, 1, 2, 3."
  difficulty: 2
- key: another-decision
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. First case 0, step adds 1. Does it reach 3? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0, 1, 2, 3."
  difficulty: 2
- key: another-new-case
  concept: mathematical-induction
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "First case 0, step adds 1. Does it reach 3? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0, 1, 2, 3."
  difficulty: 2
- key: count
  concept: mathematical-induction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does the step reach 4? 1 for yes."
  reference_answer: "1, 2, 3, 4."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: mathematical-induction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which proof reaches every size?"
  reference_answer: "The step is the bridge."
  difficulty: 2
  format: choice
  options:
  - text: "First case and a step"
    correct: true
  - text: "First case only"
    note: "The step is the bridge."
- key: elsewhere
  concept: mathematical-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. First case 0, step adds 1. Does it reach 3? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0, 1, 2, 3."
  difficulty: 2
- key: first
  concept: mathematical-induction
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Proved for 1, and each case gives the next. Does it reach 5? 1 for yes."
  reference_answer: "The step walks from 1 to 5."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "The step walks from 1 to 5."
- key: sequence
  concept: mathematical-induction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Prove the first case
  - Prove the step
  - Conclude it holds for every case
  reference_answer: Prove the first case → Prove the step → Conclude it holds for every case
  difficulty: 2
  stage: apply
---

## Induction {#prediction}
<!-- locator: Induction -->
<!-- concept: mathematical-induction -->
<!-- short -->

An AI proves a claim for 1 and says it holds for every size. What is missing?

### Try it
An AI proves a claim for 1 and says it holds for every size. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: mathematical-induction -->
<!-- short -->

Induction needs a first case and a step that turns each case into the next. The first case alone reaches nothing further.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: mathematical-induction -->
<!-- short -->

**An AI skips the step. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The step is what carries the claim forward. Without it, only the first case is proved.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which size would the first case never reach without a step?

## Induction {#read}
<!-- locator: Full text -->

**An AI proves a claim for 1 and says it holds for every size. What is missing?** Induction needs a first case and a step that turns each case into the next. The first case alone reaches nothing further.

1. Prove the first case
2. Prove the step
3. Conclude it holds for every case

**First case is 1, step adds 1. Does it reach 4? Answer 1 for yes.** 1, 2, 3, 4.

The step is what carries the claim forward. Without it, only the first case is proved.

**What carries the claim forward?** the step

### Compare the outcomes
Proved for 1, no step. Size 2 is untouched. The first case is not the whole proof.

**Watch for this mistake.** An AI skips the step. Which step fails?

**Think back.** Which size would the first case never reach without a step?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
