---
slug: aie-27-layers
title: Why no defense stops every attack
objectives:
- A filter passes every example in yesterday’s test. Can it replace checks at the point of action?
concepts:
- ai-layers
exercises:
- key: desk-measure
  concept: ai-layers
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A filter catches 45 of 50 unsafe requests. A second gate catches 4 of the remainder. How many reach manual
    review?
  answer: 1
  tolerance: 0
  reference_answer: 50 − 45 − 4 = 1.
  difficulty: 2
- key: desk-pair
  concept: ai-layers
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Anomaly warning”?
  typed: false
  text: 'Category: {{Detection}}'
  decoys:
  - Enforcement
  reference_answer: “Anomaly warning” belongs under “Detection”. Defense in depth uses several controls with different
    failure modes.
  difficulty: 2
- key: desk-classify
  concept: ai-layers
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Detection” and which under “Enforcement”?
  groups:
    Detection:
    - Suspicious text alert
    Enforcement:
    - Deny a write
    - Require a signed approval
  reference_answer: “Suspicious text alert” belongs under “Detection”. The other examples fit “Enforcement”. Defense
    in depth uses several controls with different failure modes.
  difficulty: 2
- key: desk-repair
  concept: ai-layers
  kind: check
  dimension: application
  format: fix
  prompt: Why no defense stops every attack. Which statement needs repair?
  lines:
  - Report that the detector worked perfectly.
  - A detector missed a forbidden request. The permission check denied it.
  wrong: 0
  fix: Record a detector miss and a successful block.
  decoys:
  - Disable the permission check as redundant.
  replies:
  - piece: Disable the permission check as redundant.
    note: The independent gate stopped an error the detector missed.
  reference_answer: The independent gate stopped an error the detector missed.
  difficulty: 2
- key: desk-contrast
  concept: ai-layers
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two filters use the same decision twice. What risk remains?
  options:
  - text: Both can miss the same case
    correct: true
  - text: All errors become impossible
    note: Identical decisions share the same blind spots.
  reference_answer: Identical decisions share the same blind spots.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-layers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A spam detector misses a suspicious attachment. What provides another independent safeguard?
  options:
  - text: Restrict what attachments can run
    correct: true
  - text: Rename the same detector
    note: A second label on the same decision adds no new protection.
  reference_answer: A second label on the same decision adds no new protection.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-layers
  kind: check
  dimension: recall
  format: numeric
  prompt: An application stops 12 risky calls at one layer and 3 more at the next. How many distinct calls were
    stopped?
  answer: 15
  tolerance: 0
  reference_answer: 12 + 3 = 15.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-layers
  kind: check
  dimension: application
  difficulty: 2
  prompt: A blocked operation appears in the detector’s missed cases. Which layer might still have worked?
  reference_answer: Detection and enforcement have different jobs.
  format: choice
  options:
  - text: Authorization gate
    correct: true
  - text: The detector that missed it
    note: Detection and enforcement have different jobs.
  case_of: desk-repair
- key: desk-rule
  concept: ai-layers
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A detector misses a request and the service denies it. How many unauthorized actions actually ran?
  reference_answer: The failed detection did not cause an executed action.
  format: numeric
  answer: 0
  tolerance: 0
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-layers -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Defense in depth uses several controls with different failure modes. A detector can miss unfamiliar wording. Restrict tool scope, validate proposed actions and record denied attempts. Count failures that get through all layers.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The independent gate stopped an error the detector missed.

## Why no defense stops every attack {#read}
<!-- locator: Full text -->

**A filter passes every example in yesterday’s test. Can it replace checks at the point of action?** Keep independent checks.

Defense in depth uses several controls with different failure modes. A detector can miss unfamiliar wording. Restrict tool scope, validate proposed actions and record denied attempts. Count failures that get through all layers.

### Worked example
1. 20 risky → Filter stops 16 → 4 remain
2. 4 remain → Gate stops 3 → 1 remains
3. 1 remains → Review blocks → 0 executed

### Review the claim
A detector missed a forbidden request. The permission check denied it. Record a detector miss and a successful block. The independent gate stopped an error the detector missed.

### Try another setting
A spam detector misses a suspicious attachment. What provides another independent safeguard? Restrict what attachments can run. A second label on the same decision adds no new protection.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
