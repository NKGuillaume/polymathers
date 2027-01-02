---
slug: aie-30-regression
title: Turn corrections into checks
objectives:
- A staff member corrects a deadline. How do you catch the same mistake later?
concepts:
- ai-regression
exercises:
- key: desk-count
  concept: ai-regression
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A team adds 3 cases for each of 5 confirmed mistakes. How many new cases?
  answer: 15
  tolerance: 0
  reference_answer: 3 × 5 = 15.
  difficulty: 1
- key: desk-pair
  concept: ai-regression
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Reviewed counterexample”?
  typed: false
  text: 'Category: {{Use for regression}}'
  decoys:
  - Needs review
  reference_answer: “Reviewed counterexample” belongs under “Use for regression”. A regression test turns a verified
    correction into a repeatable check.
  difficulty: 2
- key: desk-classify
  concept: ai-regression
  kind: check
  dimension: application
  format: order
  prompt: Prove a fix addresses a reported error.
  reference_answer: Reproduce the original failure → Capture it as a failing check → Apply the proposed repair →
    Run the saved check against that repair.
  difficulty: 2
  items:
  - Reproduce the original failure
  - Capture it as a failing check
  - Apply the proposed repair
  - Run the saved check against that repair
- key: desk-repair
  concept: ai-regression
  kind: check
  dimension: application
  format: fix
  prompt: Turn corrections into checks. Which statement needs repair?
  lines:
  - Save every demonstration as correct.
  - A demonstration uses the wrong term and later answers copy it.
  wrong: 0
  fix: Verify and repair the example before reuse.
  decoys:
  - Duplicate the faulty pair for consistency.
  replies:
  - piece: Duplicate the faulty pair for consistency.
    note: Repeating a mislabeled example reinforces the wrong pattern.
  reference_answer: Repeating a mislabeled example reinforces the wrong pattern.
  difficulty: 2
- key: desk-contrast
  concept: ai-regression
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A bug fix rejects every message. What companion case exposes the overcorrection?
  options:
  - text: An allowed message that must pass
    correct: true
  - text: Another blocked message
    note: Test the permitted side as well.
  reference_answer: Test the permitted side as well.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-regression
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A corrected translation mishandled a word with two meanings. What makes a useful counterexample?
  options:
  - text: A sentence needing the other meaning
    correct: true
  - text: The original sentence pasted twice
    note: A contrasting example checks whether the fix was overgeneralized.
  reference_answer: A contrasting example checks whether the fix was overgeneralized.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-regression
  kind: check
  dimension: application
  format: numeric
  prompt: Each of 6 verified failures gets one replay and two new boundary cases. How many tests are added?
  answer: 18
  tolerance: 0
  reference_answer: 6 × 3 = 18.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-regression
  kind: check
  dimension: application
  difficulty: 2
  prompt: A team corrected a spelling error in three templates and tests two languages for each. How many checks?
  reference_answer: Three times two.
  format: numeric
  answer: 6
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-regression
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Why include a similar but valid request alongside a failing example?
  reference_answer: A fix that refuses everything would otherwise look successful.
  format: blanks
  text: 'Answer: {{Detect overblocking}}'
  decoys:
  - Increase the number of identical examples
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-regression -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A regression test turns a verified correction into a repeatable check. Capture the original conditions without personal data, specify the expected result and add a nearby case where the answer changes. Models can imitate mistakes in examples, so review labels before reuse.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Repeating a mislabeled example reinforces the wrong pattern.

## Turn corrections into checks {#read}
<!-- locator: Full text -->

**A staff member corrects a deadline. How do you catch the same mistake later?** Save a checked input and expected result.

A regression test turns a verified correction into a repeatable check. Capture the original conditions without personal data, specify the expected result and add a nearby case where the answer changes. Models can imitate mistakes in examples, so review labels before reuse.

### Worked example
1. Bad example → Copied error → Remove
2. Corrected case → Expected date → Replay
3. New term → Date changes → Check boundary

### Review the claim
A demonstration uses the wrong term and later answers copy it. Verify and repair the example before reuse. Repeating a mislabeled example reinforces the wrong pattern.

### Try another setting
A corrected translation mishandled a word with two meanings. What makes a useful counterexample? A sentence needing the other meaning. A contrasting example checks whether the fix was overgeneralized.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
