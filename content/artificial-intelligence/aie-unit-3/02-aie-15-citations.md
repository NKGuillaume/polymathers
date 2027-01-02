---
slug: aie-15-citations
title: Citations
objectives:
- A notice says orientation moved to Friday. Does it establish that rain caused the move?
concepts:
- ai-citations
exercises:
- key: desk-count
  concept: ai-citations
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A review checks 12 claims and flags 3 unsupported. How many are supported?
  answer: 9
  tolerance: 0
  reference_answer: 12 − 3 = 9.
  difficulty: 1
- key: desk-pair
  concept: ai-citations
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Open Monday at 9”?
  typed: false
  text: 'Category: {{Supported by “open at 9 on Monday”}}'
  decoys:
  - Needs more evidence
  reference_answer: “Open Monday at 9” belongs under “Supported by “open at 9 on Monday””. A citation is a pointer.
  difficulty: 2
- key: desk-classify
  concept: ai-citations
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Supported by “open at 9 on Monday”” and which under “Needs more evidence”?
  groups:
    Supported by “open at 9 on Monday”:
    - Monday opening time
    Needs more evidence:
    - Tuesday hours
    - Reason for the schedule
  reference_answer: “Monday opening time” belongs under “Supported by “open at 9 on Monday””. The other examples
    fit “Needs more evidence”. A citation is a pointer.
  difficulty: 2
- key: desk-repair
  concept: ai-citations
  kind: check
  dimension: application
  format: fix
  prompt: Citations. Which statement needs repair?
  lines:
  - A report says sales rose. The draft says a new logo caused the increase.
  - Cite the report as proof of cause.
  wrong: 1
  fix: Report the rise and leave cause open.
  decoys:
  - Replace caused with definitely caused.
  replies:
  - piece: Replace caused with definitely caused.
    note: The comparison shows a change, with no evidence isolating the logo.
  reference_answer: The comparison shows a change, with no evidence isolating the logo.
  difficulty: 2
- key: desk-contrast
  concept: ai-citations
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A paper documents an association. Which claim needs extra evidence?
  options:
  - text: A caused B
    correct: true
  - text: A and B varied together
    note: Association alone cannot identify the cause.
  reference_answer: Association alone cannot identify the cause.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-citations
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A study covers adults only. Which summary stays within the evidence?
  options:
  - text: The adult group improved
    correct: true
  - text: People of every age improved
    note: No children were measured.
  reference_answer: No children were measured.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-citations
  kind: check
  dimension: application
  format: numeric
  prompt: A paragraph has 8 distinct claims. Sources cover 5 including two covered twice. How many claims still
    need support?
  answer: 3
  tolerance: 0
  reference_answer: 8 − 5 = 3.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-citations
  kind: check
  dimension: application
  difficulty: 2
  prompt: A passage gives a place but no date. Which part can you quote as confirmed?
  reference_answer: Support is specific to the claim.
  format: choice
  options:
  - text: Place
    correct: true
  - text: Date
    note: Support is specific to the claim.
  case_of: desk-repair
- key: desk-rule
  concept: ai-citations
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What connects one sentence in a reply to its evidence?
  reference_answer: A reader must be able to locate the claim.
  format: blanks
  text: 'Answer: {{A supporting passage}}'
  decoys:
  - A general home page with no relevant text
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-citations -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A citation is a pointer. Check whether the cited passage supports each separate claim, including its scope. Keep a supported date and drop an unsupported explanation. A real link can point to irrelevant evidence.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The comparison shows a change, with no evidence isolating the logo.

## Citations {#read}
<!-- locator: Full text -->

**A notice says orientation moved to Friday. Does it establish that rain caused the move?** Only the day is supported.

A citation is a pointer. Check whether the cited passage supports each separate claim, including its scope. Keep a supported date and drop an unsupported explanation. A real link can point to irrelevant evidence.

### Worked example
1. Notice → Friday only → Date supported
2. Add reason → No cause stated → Remove cause
3. Second notice → Rain named → Cause supported

### Review the claim
A report says sales rose. The draft says a new logo caused the increase. Report the rise and leave cause open. The comparison shows a change, with no evidence isolating the logo.

### Try another setting
A study covers adults only. Which summary stays within the evidence? The adult group improved. No children were measured.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
