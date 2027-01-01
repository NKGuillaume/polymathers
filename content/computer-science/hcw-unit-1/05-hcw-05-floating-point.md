---
slug: hcw-05-floating-point
title: Floating-point rounding
objectives:
- Which decimal cannot be stored exactly?
- What is stored instead?
concepts:
- hcw-floating-point
exercises:
- key: trace
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the decimal
  - Find the nearest representable value
  - Compare
  reference_answer: Write the decimal → Find the nearest representable value → Compare
  difficulty: 2
- key: measure
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  prompt: "Is 0.1 plus 0.2 exactly 0.3? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The stored sum is not exactly 0.3."
  difficulty: 2
- key: repair
  concept: hcw-floating-point
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Most decimals round"
  difficulty: 2
  format: fix
  lines:
  - "Every decimal is exact"
  - "Most decimals round"
  - The rule still needs a check
  wrong: 0
  fix: "Most decimals round"
  decoys:
  - "Integers always round"
  replies:
  - piece: "Integers always round"
    note: "An AI says every decimal is exact. Which step fails?"
- key: decision
  concept: hcw-floating-point
  kind: check
  dimension: application
  prompt: "What is stored?"
  reference_answer: "the nearest representable number"
  difficulty: 2
  format: blanks
  text: "The answer is {{the nearest representable number}}."
  decoys:
  - "the decimal you wrote"
  replies:
  - piece: "the decimal you wrote"
    note: "An AI says every decimal is exact. Which step fails?"
- key: new-case
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  prompt: "Is 0.5 exactly representable in binary? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0.5 is one half, which is one bit."
  difficulty: 2
- key: another-trace
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A money total adds 0.1 ten times. Which total is safe to trust?"
  reference_answer: "An integer count of cents"
  difficulty: 2
  options:
  - text: "An integer count of cents"
    correct: true
  - text: "The floating sum"
    note: "An AI says every decimal is exact. Which step fails?"
- key: another-measure
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Is 0.1 plus 0.2 exactly 0.3? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The stored sum is not exactly 0.3."
  difficulty: 2
- key: another-repair
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Is 0.5 exactly representable in binary? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0.5 is one half, which is one bit."
  difficulty: 2
- key: another-decision
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Is 0.5 exactly representable in binary? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0.5 is one half, which is one bit."
  difficulty: 2
- key: another-new-case
  concept: hcw-floating-point
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Is 0.5 exactly representable in binary? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0.5 is one half, which is one bit."
  difficulty: 2
- key: count
  concept: hcw-floating-point
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is 0.1 plus 0.2 exactly 0.3? 0 for no."
  reference_answer: "The stored sum is not exactly 0.3."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-floating-point
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which value is exact?"
  reference_answer: "0.5 is a power of one half."
  difficulty: 2
  format: choice
  options:
  - text: "0.5"
    correct: true
  - text: "0.1"
    note: "0.5 is a power of one half."
- key: elsewhere
  concept: hcw-floating-point
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Is 0.5 exactly representable in binary? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "0.5 is one half, which is one bit."
  difficulty: 2
- key: first
  concept: hcw-floating-point
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You add 0.1 three times. Is the result exactly 0.3? 0 for no."
  reference_answer: "0.1 is not exact, so three of them are not 0.3."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "1"
    note: "0.1 is not exact, so three of them are not 0.3."
- key: sequence
  concept: hcw-floating-point
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the decimal
  - Find the nearest representable value
  - Compare
  reference_answer: Write the decimal → Find the nearest representable value → Compare
  difficulty: 2
  stage: apply
---

## Floating-point rounding {#prediction}
<!-- locator: Floating-point rounding -->
<!-- concept: hcw-floating-point -->
<!-- short -->

An AI adds 0.1 and 0.2 and says the result is exactly 0.3. What is stored?

### Try it
An AI adds 0.1 and 0.2 and says the result is exactly 0.3. What is stored?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-floating-point -->
<!-- short -->

Most decimals cannot be stored exactly. The machine keeps the nearest representable number, so 0.1 plus 0.2 is not exactly 0.3.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-floating-point -->
<!-- short -->

**An AI says every decimal is exact. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The nearest representable value, not the decimal you wrote.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which sum would land exactly?

## Floating-point rounding {#read}
<!-- locator: Full text -->

**An AI adds 0.1 and 0.2 and says the result is exactly 0.3. What is stored?** Most decimals cannot be stored exactly. The machine keeps the nearest representable number, so 0.1 plus 0.2 is not exactly 0.3.

1. Write the decimal
2. Find the nearest representable value
3. Compare

**Is 0.1 plus 0.2 exactly 0.3? Answer 0 for no.** The stored sum is not exactly 0.3.

The nearest representable value, not the decimal you wrote.

**What is stored?** the nearest representable number

### Compare the outcomes
0.1 has no finite binary. The stored value is close, not equal.

**Watch for this mistake.** An AI says every decimal is exact. Which step fails?

**Think back.** Which sum would land exactly?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
