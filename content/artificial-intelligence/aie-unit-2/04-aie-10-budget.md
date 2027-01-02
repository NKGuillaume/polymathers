---
slug: aie-10-budget
title: Choosing what goes in the prompt
objectives:
- There is room for only one passage. Which belongs in a question about this fall’s fees?
concepts:
- ai-budget
exercises:
- key: desk-measure
  concept: ai-budget
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A shared limit of 1600 tokens reserves 300 for output and 200 for instructions. How many remain for documents?
  answer: 1100
  tolerance: 0
  reference_answer: 1600 − 300 − 200 = 1100.
  difficulty: 2
- key: desk-pair
  concept: ai-budget
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Effective date”?
  typed: false
  text: 'Category: {{Keep}}'
  decoys:
  - Trim first
  reference_answer: “Effective date” belongs under “Keep”. A context window is a limited budget shared by the request
    and generated answer in this example.
  difficulty: 2
- key: desk-classify
  concept: ai-budget
  kind: check
  dimension: application
  format: order
  prompt: Budget one excerpt after allowing for fixed instructions and the answer.
  reference_answer: Find the total window size → Subtract both reservations from the total → Choose an excerpt within
    the remaining space.
  difficulty: 2
  items:
  - Find the total window size
  - Subtract both reservations from the total
  - Choose an excerpt within the remaining space
- key: desk-repair
  concept: ai-budget
  kind: check
  dimension: application
  format: fix
  prompt: Choosing what goes in the prompt. Which statement needs repair?
  lines:
  - The window is full before any answer can be generated.
  - Add a second copy of the policy.
  wrong: 1
  fix: Remove duplicate background text.
  decoys:
  - Cut the exception from the rule.
  replies:
  - piece: Cut the exception from the rule.
    note: A duplicate can go without losing the condition that changes the decision.
  reference_answer: A duplicate can go without losing the condition that changes the decision.
  difficulty: 2
- key: desk-contrast
  concept: ai-budget
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A long transcript repeats a policy ten times. What can be compressed safely if wording is identical?
  options:
  - text: Repeated copies
    correct: true
  - text: The only exception
    note: Keep one complete copy with its conditions.
  reference_answer: Keep one complete copy with its conditions.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-budget
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A brief must fit one slide. Which detail should survive trimming a refund policy?
  options:
  - text: Exclusions that change eligibility
    correct: true
  - text: A repeated welcome paragraph
    note: Removing an exception can reverse the answer.
  reference_answer: Removing an exception can reverse the answer.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-budget
  kind: check
  dimension: recall
  format: numeric
  prompt: A 2000-token budget already uses 1200 tokens. Reserve 500 for output. How much remains?
  answer: 300
  tolerance: 0
  reference_answer: 2000 − 1200 − 500 = 300.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-budget
  kind: check
  dimension: application
  difficulty: 2
  prompt: A prompt uses 650 tokens and leaves 350 free. What is the total limit?
  reference_answer: Add occupied and free capacity.
  format: numeric
  answer: 1000
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-budget
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What can a duplicated reference consume even when it adds no facts?
  reference_answer: Each copy takes up part of the input.
  format: blanks
  text: 'Answer: {{Context space}}'
  decoys:
  - Additional verified facts
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-budget -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A context window is a limited budget shared by the request and generated answer in this example. Reserve space for the response first. Rank candidate evidence by relevance, authority and date. Repeating a paragraph uses space without adding evidence.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A duplicate can go without losing the condition that changes the decision.

## Choosing what goes in the prompt {#read}
<!-- locator: Full text -->

**There is room for only one passage. Which belongs in a question about this fall’s fees?** Current fall fee table.

A context window is a limited budget shared by the request and generated answer in this example. Reserve space for the response first. Rank candidate evidence by relevance, authority and date. Repeating a paragraph uses space without adding evidence.

### Worked example
1. 800 total → 200 reserved → 600 left
2. 600 left → 100 rules → 500 left
3. 500 left → 450 source → 50 free

### Review the claim
The window is full before any answer can be generated. Remove duplicate background text. A duplicate can go without losing the condition that changes the decision.

### Try another setting
A brief must fit one slide. Which detail should survive trimming a refund policy? Exclusions that change eligibility. Removing an exception can reverse the answer.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
