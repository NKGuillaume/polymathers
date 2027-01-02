---
slug: aie-09-few-shot
title: Examples in the prompt
objectives:
- A labeler sees only examples tagged “approve”. Which new example teaches where approval stops?
concepts:
- ai-few-shot
exercises:
- key: desk-count
  concept: ai-few-shot
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Eight demonstrations include 6 positive labels. How many are negative if there are only two labels?
  answer: 2
  tolerance: 0
  reference_answer: 8 − 6 = 2.
  difficulty: 1
- key: desk-pair
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Day 9 labeled late”?
  typed: false
  text: 'Category: {{Examples}}'
  decoys:
  - Instructions
  reference_answer: “Day 9 labeled late” belongs under “Examples”. Few-shot prompting supplies worked input and
    output pairs.
  difficulty: 2
- key: desk-classify
  concept: ai-few-shot
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Examples” and which under “Instructions”?
  groups:
    Examples:
    - Day 6 labeled on time
    Instructions:
    - Assign one label
    - Use the seven-day rule
  reference_answer: “Day 6 labeled on time” belongs under “Examples”. The other examples fit “Instructions”. Few-shot
    prompting supplies worked input and output pairs.
  difficulty: 2
- key: desk-repair
  concept: ai-few-shot
  kind: check
  dimension: application
  format: fix
  prompt: Examples in the prompt. Which statement needs repair?
  lines:
  - Keep that label as variation.
  - The rule says overdue starts after day 7. A day 8 example is marked on time.
  wrong: 0
  fix: Relabel day 8 as overdue.
  decoys:
  - Mark day 7 overdue as well.
  replies:
  - piece: Mark day 7 overdue as well.
    note: Exactly seven days still meets the stated limit.
  reference_answer: Exactly seven days still meets the stated limit.
  difficulty: 2
- key: desk-contrast
  concept: ai-few-shot
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two examples map the identical input to different labels under the same rule. What comes first?
  options:
  - text: Resolve the labeling conflict
    correct: true
  - text: Add both a second time
    note: Conflicting demonstrations make the target behavior unclear.
  reference_answer: Conflicting demonstrations make the target behavior unclear.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-few-shot
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A sorter confuses glass with clear plastic. Which demonstration teaches the difference?
  options:
  - text: Two transparent items with different materials
    correct: true
  - text: Two opaque metal cans
    note: Hold appearance constant while changing the property that matters.
  reference_answer: Hold appearance constant while changing the property that matters.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-few-shot
  kind: check
  dimension: application
  format: numeric
  prompt: Three labels each need a clear example and a borderline example. How many pairs of input and output are
    required?
  answer: 6
  tolerance: 0
  reference_answer: 3 × 2 = 6.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-few-shot
  kind: check
  dimension: application
  difficulty: 2
  prompt: The threshold is at least 10. Which case belongs on the accepted side?
  reference_answer: Inclusive thresholds include equality.
  format: choice
  options:
  - text: '10'
    correct: true
  - text: '9'
    note: Inclusive thresholds include equality.
  case_of: desk-repair
- key: desk-rule
  concept: ai-few-shot
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What distinguishes a demonstration from an instruction?
  reference_answer: A worked pair shows how the rule applies.
  format: blanks
  text: 'Answer: {{A worked input and output}}'
  decoys:
  - A general request alone
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-few-shot -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Few-shot prompting supplies worked input and output pairs. Show the smallest difference that changes the decision. Keep examples consistent with the written rules and check them on unseen inputs.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Exactly seven days still meets the stated limit.

## Examples in the prompt {#read}
<!-- locator: Full text -->

**A labeler sees only examples tagged “approve”. Which new example teaches where approval stops?** A near miss labeled review.

Few-shot prompting supplies worked input and output pairs. Show the smallest difference that changes the decision. Keep examples consistent with the written rules and check them on unseen inputs.

### Worked example
1. Signed → Complete → Approve
2. Unsigned → Same form → Review
3. Signed → Missing page → Review

### Review the claim
The rule says overdue starts after day 7. A day 8 example is marked on time. Relabel day 8 as overdue. Exactly seven days still meets the stated limit.

### Try another setting
A sorter confuses glass with clear plastic. Which demonstration teaches the difference? Two transparent items with different materials. Hold appearance constant while changing the property that matters.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
