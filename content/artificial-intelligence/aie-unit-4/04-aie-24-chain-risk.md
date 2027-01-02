---
slug: aie-24-chain-risk
title: Small errors multiply
objectives:
- Two independent stages each succeed 90% of the time. Is the chance both succeed still 90%?
concepts:
- ai-chain-risk
exercises:
- key: desk-measure
  concept: ai-chain-risk
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Out of 200 requests, 80% clear stage one. Of those, 75% clear stage two. How many finish?
  answer: 120
  tolerance: 0
  reference_answer: 200 × 0.8 × 0.75 = 120.
  difficulty: 2
- key: desk-pair
  concept: ai-chain-risk
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Same upstream fault”?
  typed: false
  text: 'Category: {{Dependent risk}}'
  decoys:
  - Direct chain evidence
  reference_answer: “Same upstream fault” belongs under “Dependent risk”. For a chain that needs every stage, multiply
    each chance of success given all previous stages succeeded.
  difficulty: 2
- key: desk-classify
  concept: ai-chain-risk
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Dependent risk” and which under “Direct chain evidence”?
  groups:
    Dependent risk:
    - Shared outage
    Direct chain evidence:
    - Completed runs
    - Paired stage records
  reference_answer: “Shared outage” belongs under “Dependent risk”. The other examples fit “Direct chain evidence”.
    For a chain that needs every stage, multiply each chance of success given all previous stages succeeded.
  difficulty: 2
- key: desk-repair
  concept: ai-chain-risk
  kind: check
  dimension: application
  format: fix
  prompt: Small errors multiply. Which statement needs repair?
  lines:
  - Assume independence without checking.
  - Two steps share a service outage. Only separate success rates are known.
  wrong: 0
  fix: Measure joint success on paired runs.
  decoys:
  - Average both rates for chain success.
  replies:
  - piece: Average both rates for chain success.
    note: A shared failure can make the outcomes move together.
  reference_answer: A shared failure can make the outcomes move together.
  difficulty: 2
- key: desk-contrast
  concept: ai-chain-risk
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A later step runs only after a first success. Which rate belongs in the product?
  options:
  - text: Success among cases reaching that step
    correct: true
  - text: Success on an unrelated population
    note: Conditional rates follow the actual chain.
  reference_answer: Conditional rates follow the actual chain.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-chain-risk
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two backups use the same power supply. What weakens the claim that one always survives?
  options:
  - text: A shared power failure
    correct: true
  - text: Different file names
    note: One event can disable both copies.
  reference_answer: One event can disable both copies.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-chain-risk
  kind: check
  dimension: recall
  format: numeric
  prompt: Three quarters of 80 cases reach stage two. Half of those pass. How many finish?
  answer: 30
  tolerance: 0
  reference_answer: 80 × 0.75 × 0.5 = 30.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-chain-risk
  kind: check
  dimension: application
  difficulty: 2
  prompt: Two independent steps each pass half the time. What percent pass both?
  reference_answer: One half of one half is one quarter.
  format: numeric
  answer: 25
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-chain-risk
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: An independent stage has a 100% success rate. What happens to chain success when it is added?
  reference_answer: Multiplication by one preserves a probability.
  format: blanks
  text: 'Answer: {{Unchanged}}'
  decoys:
  - It always drops
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-chain-risk -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

For a chain that needs every stage, multiply each chance of success given all previous stages succeeded. Independent stages let you use their separate rates directly. Shared outages can invalidate that shortcut.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A shared failure can make the outcomes move together.

## Small errors multiply {#read}
<!-- locator: Full text -->

**Two independent stages each succeed 90% of the time. Is the chance both succeed still 90%?** It falls below 90%.

For a chain that needs every stage, multiply each chance of success given all previous stages succeeded. Independent stages let you use their separate rates directly. Shared outages can invalidate that shortcut.

### Worked example
1. One stage → 90 of 100 → 90%
2. Two stages → 90% of 90 → 81%
3. Three stages → 90% of 81 → 72.9%

### Review the claim
Two steps share a service outage. Only separate success rates are known. Measure joint success on paired runs. A shared failure can make the outcomes move together.

### Try another setting
Two backups use the same power supply. What weakens the claim that one always survives? A shared power failure. One event can disable both copies.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
