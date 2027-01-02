---
slug: aie-31-run-evidence
title: Proof, not “done”
objectives:
- An assistant reports “all tests passed” without a run ID. What would let you verify that claim?
concepts:
- ai-run-evidence
exercises:
- key: desk-measure
  concept: ai-run-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A suite lists 64 required checks. Fifty-seven passed and three failed. How many have no result?
  answer: 4
  tolerance: 0
  reference_answer: 64 − 57 − 3 = 4.
  difficulty: 2
- key: desk-pair
  concept: ai-run-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Recorded test result”?
  typed: false
  text: 'Category: {{Reproducible evidence}}'
  decoys:
  - Unsupported assertion
  reference_answer: “Recorded test result” belongs under “Reproducible evidence”. Match evidence to the claim.
  difficulty: 2
- key: desk-classify
  concept: ai-run-evidence
  kind: check
  dimension: application
  format: order
  prompt: Produce evidence for a release decision.
  reference_answer: Identify the exact revision → Run the required suite on that revision → Compare the executed
    IDs to the required list → Report the verified outcomes and gaps.
  difficulty: 2
  items:
  - Identify the exact revision
  - Run the required suite on that revision
  - Compare the executed IDs to the required list
  - Report the verified outcomes and gaps
- key: desk-repair
  concept: ai-run-evidence
  kind: check
  dimension: application
  format: fix
  prompt: Proof, not “done”. Which statement needs repair?
  lines:
  - The report shows 19 passing checks. The required suite contains 20.
  - Declare the entire suite green.
  wrong: 1
  fix: Identify the missing check and rerun it.
  decoys:
  - Round 95% up to full coverage.
  replies:
  - piece: Round 95% up to full coverage.
    note: A check that never ran provides no evidence about the behavior.
  reference_answer: A check that never ran provides no evidence about the behavior.
  difficulty: 2
- key: desk-contrast
  concept: ai-run-evidence
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: The correct tests ran on yesterday’s revision. What should happen before certifying a change?
  options:
  - text: Rerun on the current revision
    correct: true
  - text: Relabel the old report
    note: The changed code was never exercised.
  reference_answer: The changed code was never exercised.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-run-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A courier claims all parcels arrived. Which evidence answers that claim?
  options:
  - text: Delivery receipts matched to every parcel
    correct: true
  - text: A photo of a loaded truck
    note: Loading and arrival are different events.
  reference_answer: Loading and arrival are different events.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-run-evidence
  kind: check
  dimension: recall
  format: numeric
  prompt: A log covers 21 of 25 required checks. How many lack evidence?
  answer: 4
  tolerance: 0
  reference_answer: 25 − 21 = 4.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-run-evidence
  kind: check
  dimension: application
  difficulty: 2
  prompt: A change passes 8 tests locally. The release requires 10 distinct checks. How many remain?
  reference_answer: Only eight have results.
  format: numeric
  answer: 2
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-run-evidence
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Which identifier connects a run to the code it evaluated?
  reference_answer: The same person can submit many revisions.
  format: blanks
  text: 'Answer: {{Revision identifier}}'
  decoys:
  - The developer’s display name
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-run-evidence -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Match evidence to the claim. A useful test record names the revision, suite, outcome and skipped checks. Compare the test inventory before and after a change. Passing a smaller suite can conceal a missing requirement.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A check that never ran provides no evidence about the behavior.

## Proof, not “done” {#read}
<!-- locator: Full text -->

**An assistant reports “all tests passed” without a run ID. What would let you verify that claim?** A run log tied to the exact revision.

Match evidence to the claim. A useful test record names the revision, suite, outcome and skipped checks. Compare the test inventory before and after a change. Passing a smaller suite can conceal a missing requirement.

### Worked example
1. Old run → Revision A → Wrong build
2. Current run → Tests skipped → Partial
3. Full rerun → Same revision → Check results

### Review the claim
The report shows 19 passing checks. The required suite contains 20. Identify the missing check and rerun it. A check that never ran provides no evidence about the behavior.

### Try another setting
A courier claims all parcels arrived. Which evidence answers that claim? Delivery receipts matched to every parcel. Loading and arrival are different events.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
