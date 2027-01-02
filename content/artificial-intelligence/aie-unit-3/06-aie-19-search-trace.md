---
slug: aie-19-search-trace
title: Search errors and answer errors
objectives:
- The correct deadline appears in the text sent to the model, yet its answer gives yesterday’s date. Where did this
  run first go wrong after retrieval?
concepts:
- ai-search-trace
exercises:
- key: desk-measure
  concept: ai-search-trace
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Of 50 failed answers, 18 lacked a search hit and 7 other hits were cut before sending. How many failures
    had the needed text in the request?
  answer: 25
  tolerance: 0
  reference_answer: 50 − 18 − 7 = 25.
  difficulty: 2
- key: desk-pair
  concept: ai-search-trace
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Passage truncated”?
  typed: false
  text: 'Category: {{Evidence missing}}'
  decoys:
  - Evidence present
  reference_answer: “Passage truncated” belongs under “Evidence missing”. Inspect the passages the model actually
    received.
  difficulty: 2
- key: desk-classify
  concept: ai-search-trace
  kind: check
  dimension: application
  format: order
  prompt: Trace a missing passage from the question to the reply.
  reference_answer: Issue the query → Record the returned passages → Capture which results reach the prompt → Compare
    the reply with the delivered text.
  difficulty: 2
  items:
  - Issue the query
  - Record the returned passages
  - Capture which results reach the prompt
  - Compare the reply with the delivered text
- key: desk-repair
  concept: ai-search-trace
  kind: check
  dimension: application
  format: fix
  prompt: Search errors and answer errors. Which statement needs repair?
  lines:
  - Blame reasoning immediately.
  - The search log lists the correct file. The submitted prompt contains only its title.
  wrong: 0
  fix: Inspect why the passage was omitted.
  decoys:
  - Assume a file title supplies the policy.
  replies:
  - piece: Assume a file title supplies the policy.
    note: A search hit is different from evidence in the final request.
  reference_answer: A search hit is different from evidence in the final request.
  difficulty: 2
- key: desk-contrast
  concept: ai-search-trace
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A controlled replay with the missing passage now succeeds. Where is the strongest lead?
  options:
  - text: Evidence delivery
    correct: true
  - text: Changing the writing style
    note: Supplying evidence changed the result.
  reference_answer: Supplying evidence changed the result.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-search-trace
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A courier picks the right book but delivers an empty envelope. Which stage deserves inspection?
  options:
  - text: Packing
    correct: true
  - text: Catalog matching
    note: The correct item disappeared between selection and delivery.
  reference_answer: The correct item disappeared between selection and delivery.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-search-trace
  kind: check
  dimension: recall
  format: numeric
  prompt: Of 40 questions, 30 received the right evidence. How many did not?
  answer: 10
  tolerance: 0
  reference_answer: 40 − 30 = 10.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-search-trace
  kind: check
  dimension: application
  difficulty: 2
  prompt: A search index lacks the needed handbook altogether. Where should the first fix go?
  reference_answer: A missing source must enter the index first.
  format: choice
  options:
  - text: Document ingestion
    correct: true
  - text: Answer tone
    note: A missing source must enter the index first.
  case_of: desk-repair
- key: desk-rule
  concept: ai-search-trace
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: If an index contains the source but no result reaches the model, what evidence should you inspect next?
  reference_answer: Compare the two stages to locate the loss.
  format: blanks
  text: 'Answer: {{Retrieved and transmitted passages}}'
  decoys:
  - Sentence fluency alone
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-search-trace -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Inspect the passages the model actually received. If the needed evidence is missing, investigate search and context assembly. If it is present and clear, examine how the answer used it. Replay with a known-good passage to isolate the failure.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A search hit is different from evidence in the final request.

## Search errors and answer errors {#read}
<!-- locator: Full text -->

**The correct deadline appears in the text sent to the model, yet its answer gives yesterday’s date. Where did this run first go wrong after retrieval?** Answer generation.

Inspect the passages the model actually received. If the needed evidence is missing, investigate search and context assembly. If it is present and clear, examine how the answer used it. Replay with a known-good passage to isolate the failure.

### Worked example
1. No result → No source → Inspect search
2. Result cut → Not sent → Inspect packing
3. Source sent → Wrong answer → Inspect use

### Review the claim
The search log lists the correct file. The submitted prompt contains only its title. Inspect why the passage was omitted. A search hit is different from evidence in the final request.

### Try another setting
A courier picks the right book but delivers an empty envelope. Which stage deserves inspection? Packing. The correct item disappeared between selection and delivery.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
