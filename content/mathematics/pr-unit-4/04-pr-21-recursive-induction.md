---
slug: pr-21-recursive-induction
title: Induction on recursion
objectives:
- What is the base of the recursion?
- What must the recursive step preserve?
concepts:
- recursive-induction
exercises:
- key: trace
  concept: recursive-induction
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Prove the base
  - Prove the step preserves the claim
  - Conclude it holds for every input
  reference_answer: Prove the base → Prove the step preserves the claim → Conclude it holds for every input
  difficulty: 2
- key: measure
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "Base is the empty list. Does the recursive line cover it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The base is a separate case."
  difficulty: 2
- key: repair
  concept: recursive-induction
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The base is a separate case"
  difficulty: 2
  format: fix
  lines:
  - "The recursive line covers the base"
  - "The base is a separate case"
  - The rule still needs a check
  wrong: 0
  fix: "The base is a separate case"
  decoys:
  - "The step can change the claim"
  replies:
  - piece: "The step can change the claim"
    note: "An AI skips the base. Which step fails?"
- key: decision
  concept: recursive-induction
  kind: check
  dimension: application
  prompt: "What must the step preserve?"
  reference_answer: "the claim"
  difficulty: 2
  format: blanks
  text: "The answer is {{the claim}}."
  decoys:
  - "only the base"
  replies:
  - piece: "only the base"
    note: "An AI skips the base. Which step fails?"
- key: new-case
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "Base proved, step preserves. Does it hold for every input? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Base and step cover every input."
  difficulty: 2
- key: another-trace
  concept: recursive-induction
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A length function returns 0 on empty and 1 plus the rest otherwise. Which case is the base?"
  reference_answer: "The empty list"
  difficulty: 2
  options:
  - text: "The empty list"
    correct: true
  - text: "The recursive line"
    note: "An AI skips the base. Which step fails?"
- key: another-measure
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Base is the empty list. Does the recursive line cover it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The base is a separate case."
  difficulty: 2
- key: another-repair
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Base proved, step preserves. Does it hold for every input? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Base and step cover every input."
  difficulty: 2
- key: another-decision
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Base proved, step preserves. Does it hold for every input? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Base and step cover every input."
  difficulty: 2
- key: another-new-case
  concept: recursive-induction
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Base proved, step preserves. Does it hold for every input? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Base and step cover every input."
  difficulty: 2
- key: count
  concept: recursive-induction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does the recursive line cover the empty list? 0 for no."
  reference_answer: "The base is a separate case."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: recursive-induction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which proof covers a recursive function?"
  reference_answer: "The base is where it starts."
  difficulty: 2
  format: choice
  options:
  - text: "Base and a preserving step"
    correct: true
  - text: "The recursive line only"
    note: "The base is where it starts."
- key: elsewhere
  concept: recursive-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Base proved, step preserves. Does it hold for every input? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Base and step cover every input."
  difficulty: 2
- key: first
  concept: recursive-induction
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A sum returns 0 on empty. Which case must be proved on its own?"
  reference_answer: "The base is separate."
  difficulty: 2
  format: choice
  options:
  - text: "The empty list"
    correct: true
  - text: "The recursive call"
    note: "The base is separate."
- key: sequence
  concept: recursive-induction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Prove the base
  - Prove the step preserves the claim
  - Conclude it holds for every input
  reference_answer: Prove the base → Prove the step preserves the claim → Conclude it holds for every input
  difficulty: 2
  stage: apply
---

## Induction on recursion {#prediction}
<!-- locator: Induction on recursion -->
<!-- concept: recursive-induction -->
<!-- short -->

An AI proves a recursive function by checking the recursive line only. What is missing?

### Try it
An AI proves a recursive function by checking the recursive line only. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: recursive-induction -->
<!-- short -->

Prove the base of the recursion, then that the recursive step preserves the claim. The line alone does not cover the base.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: recursive-induction -->
<!-- short -->

**An AI skips the base. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The base and the step are both required. A recursive line with no base never starts.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which input would the recursive line never reach without a base?

## Induction on recursion {#read}
<!-- locator: Full text -->

**An AI proves a recursive function by checking the recursive line only. What is missing?** Prove the base of the recursion, then that the recursive step preserves the claim. The line alone does not cover the base.

1. Prove the base
2. Prove the step preserves the claim
3. Conclude it holds for every input

**Base is the empty list. Does the recursive line cover it? Answer 0 for no.** The base is a separate case.

The base and the step are both required. A recursive line with no base never starts.

**What must the step preserve?** the claim

### Compare the outcomes
The recursive line never runs on the empty list. Skipping the base leaves that case open.

**Watch for this mistake.** An AI skips the base. Which step fails?

**Think back.** Which input would the recursive line never reach without a base?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
