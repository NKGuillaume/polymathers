---
slug: aie-02-grounding
title: Confident wrong answers
objectives:
- The assistant gives the same room number three times. No directory was supplied. Can you post it?
concepts:
- ai-grounding
exercises:
- key: desk-count
  concept: ai-grounding
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A generated map names 14 offices. The directory confirms 11. How many still need checking?
  answer: 3
  tolerance: 0
  reference_answer: 14 − 11 = 3.
  difficulty: 1
- key: desk-pair
  concept: ai-grounding
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Identical drafts”?
  typed: false
  text: 'Category: {{Agreement}}'
  decoys:
  - Verification
  reference_answer: “Identical drafts” belongs under “Agreement”. A hallucination is a plausible answer without
    adequate factual grounding.
  difficulty: 2
- key: desk-classify
  concept: ai-grounding
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Agreement” and which under “Verification”?
  groups:
    Agreement:
    - Repeated answer
    Verification:
    - Check room list
    - Read posted hours
  reference_answer: “Repeated answer” belongs under “Agreement”. The other examples fit “Verification”. A hallucination
    is a plausible answer without adequate factual grounding.
  difficulty: 2
- key: desk-repair
  concept: ai-grounding
  kind: check
  dimension: application
  format: fix
  prompt: Confident wrong answers. Which statement needs repair?
  lines:
  - Publish both hours as confirmed.
  - A reply says the library opens at eight. The notice gives only closing time.
  wrong: 0
  fix: Flag opening time as unknown.
  decoys:
  - Infer opening from closing time.
  replies:
  - piece: Infer opening from closing time.
    note: A closing hour puts no exact value on the opening hour.
  reference_answer: A closing hour puts no exact value on the opening hour.
  difficulty: 2
- key: desk-contrast
  concept: ai-grounding
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A bot gives a different extension each run. What would resolve the conflict?
  options:
  - text: Call the main desk
    correct: true
  - text: Average the extensions
    note: Phone extensions identify people, so their average has no meaning.
  reference_answer: Phone extensions identify people, so their average has no meaning.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-grounding
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A summary names a prize winner absent from the results page. What belongs in the article?
  options:
  - text: Hold the name for confirmation
    correct: true
  - text: Use the most frequent spelling
    note: Spelling consistency cannot establish who won.
  reference_answer: Spelling consistency cannot establish who won.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-grounding
  kind: check
  dimension: application
  format: numeric
  prompt: A reply makes 9 factual claims. A source supports 4 and contradicts 2. How many are neither supported
    nor contradicted?
  answer: 3
  tolerance: 0
  reference_answer: 9 − 4 − 2 = 3.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-grounding
  kind: check
  dimension: application
  difficulty: 2
  prompt: Two summaries cite the same incorrect article. How many independent underlying sources do they provide?
  reference_answer: Both rely on one article.
  format: numeric
  answer: 1
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-grounding
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Does a confident voice authenticate a citation?
  reference_answer: Check that the reference exists and supports the claim.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-grounding -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A hallucination is a plausible answer without adequate factual grounding. Consistency tells you whether runs agree. Verification asks whether the claim matches an independent record. When the record is missing, say what is unknown.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A closing hour puts no exact value on the opening hour.

## Confident wrong answers {#read}
<!-- locator: Full text -->

**The assistant gives the same room number three times. No directory was supplied. Can you post it?** Check the directory first.

A hallucination is a plausible answer without adequate factual grounding. Consistency tells you whether runs agree. Verification asks whether the claim matches an independent record. When the record is missing, say what is unknown.

### Worked example
1. Run one → Room 12 → Unverified
2. Run two → Room 12 → Still unknown
3. Room list → Room 21 → Conflict

### Review the claim
A reply says the library opens at eight. The notice gives only closing time. Flag opening time as unknown. A closing hour puts no exact value on the opening hour.

### Try another setting
A summary names a prize winner absent from the results page. What belongs in the article? Hold the name for confirmation. Spelling consistency cannot establish who won.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
