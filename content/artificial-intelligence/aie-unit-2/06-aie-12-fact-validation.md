---
slug: aie-12-fact-validation
title: Right format, wrong value
objectives:
- The source says May 8. The response says May 9 in the required date format. Which test failed?
concepts:
- ai-fact-validation
exercises:
- key: desk-count
  concept: ai-fact-validation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A bill lists three items of 8 credits each. The record says 28. By how many credits is it too high?
  answer: 4
  tolerance: 0
  reference_answer: 28 − 3 × 8 = 4.
  difficulty: 1
- key: desk-pair
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Number expected but text received”?
  typed: false
  text: 'Category: {{Shape defect}}'
  decoys:
  - Fact defect
  reference_answer: “Number expected but text received” belongs under “Shape defect”. Syntactic validation checks
    shape.
  difficulty: 2
- key: desk-classify
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: order
  prompt: Verify a structured record before storing it.
  reference_answer: Parse the incoming text → Check the fields of the parsed object → Match the validated fields
    to the correct source row → Store the verified record.
  difficulty: 2
  items:
  - Parse the incoming text
  - Check the fields of the parsed object
  - Match the validated fields to the correct source row
  - Store the verified record
- key: desk-repair
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: fix
  prompt: Right format, wrong value. Which statement needs repair?
  lines:
  - Store it because parsing passed.
  - An invoice parses correctly but the total differs from the sum of its lines.
  wrong: 0
  fix: Recompute and flag the mismatch.
  decoys:
  - Reformat the same wrong total.
  replies:
  - piece: Reformat the same wrong total.
    note: Changing the display does not reconcile the amounts.
  reference_answer: Changing the display does not reconcile the amounts.
  difficulty: 2
- key: desk-contrast
  concept: ai-fact-validation
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A valid day belongs to another year. What needs checking?
  options:
  - text: The full effective date
    correct: true
  - text: The separator character
    note: Correct punctuation cannot establish the year.
  reference_answer: Correct punctuation cannot establish the year.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-fact-validation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A delivery address has five digits in the postal field but belongs to another town. What resolves this?
  options:
  - text: Compare town and code with a directory
    correct: true
  - text: Count the digits again
    note: The failure concerns the relationship between fields.
  reference_answer: The failure concerns the relationship between fields.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: numeric
  prompt: Twenty records pass the schema. Four cite the wrong term and two others use the wrong amount. How many
    survive factual review?
  answer: 14
  tolerance: 0
  reference_answer: 20 − 4 − 2 = 14.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-fact-validation
  kind: check
  dimension: application
  difficulty: 2
  prompt: The fee table says 15, while the output says 51. What is the absolute difference?
  reference_answer: Subtract 15 from 51.
  format: numeric
  answer: 36
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-fact-validation
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Can a valid product code still identify the wrong product?
  reference_answer: A code can be well formed and refer to the wrong row.
  format: blanks
  text: 'Answer: {{Yes}}'
  decoys:
  - 'No'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-fact-validation -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Syntactic validation checks shape. Semantic validation checks the value against a source or rule. Match the correct row, term and year before comparing the fields. Route disagreements to review before saving.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Changing the display does not reconcile the amounts.

## Right format, wrong value {#read}
<!-- locator: Full text -->

**The source says May 8. The response says May 9 in the required date format. Which test failed?** Agreement with the source.

Syntactic validation checks shape. Semantic validation checks the value against a source or rule. Match the correct row, term and year before comparing the fields. Route disagreements to review before saving.

### Worked example
1. May 8 → Shape passes → Matches
2. May 9 → Shape passes → Conflict
3. No value → Shape fails → Stop

### Review the claim
An invoice parses correctly but the total differs from the sum of its lines. Recompute and flag the mismatch. Changing the display does not reconcile the amounts.

### Try another setting
A delivery address has five digits in the postal field but belongs to another town. What resolves this? Compare town and code with a directory. The failure concerns the relationship between fields.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
