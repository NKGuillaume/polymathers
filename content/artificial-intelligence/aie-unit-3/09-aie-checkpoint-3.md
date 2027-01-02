---
slug: aie-checkpoint-3
title: 'Checkpoint: A store’s return policy'
objectives:
- Retrieval
concepts:
- retrieval-augmented-generation
- ai-citations
- ai-text-vectors
- keyword-and-embedding-search
- ai-chunks
- ai-search-trace
- when-to-fine-tune
exercises:
- key: field-01
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The shop updates its policy weekly. What should supply the rules for an order placed today?
  reference_answer: Check which version governs the transaction.
  format: choice
  options:
  - text: The policy effective today
    correct: true
  - text: A sample from the opening year
    note: Check which version governs the transaction.
- key: field-02
  concept: ai-citations
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A receipt confirms purchase but says nothing about refunds. What can be concluded?
  reference_answer: The document establishes only the transaction.
  format: choice
  options:
  - text: The purchase occurred
    correct: true
  - text: The refund is guaranteed
    note: The document establishes only the transaction.
- key: field-03
  concept: ai-text-vectors
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A query vector (0, 1) meets a passage vector (4, 3). What is their dot product?
  reference_answer: Zero times four plus one times three gives three.
  format: numeric
  answer: 3
  tolerance: 0
- key: field-04
  concept: keyword-and-embedding-search
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A search for SKU G120 returns G102. Which condition must be added?
  reference_answer: Similar product names do not resolve identity.
  format: choice
  options:
  - text: Match every identifier character
    correct: true
  - text: Accept the closest category
    note: Similar product names do not resolve identity.
- key: field-05
  concept: ai-chunks
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: “Except opened cosmetics” starts the next fragment. What should accompany the refund window?
  reference_answer: The exception can reverse eligibility.
  format: choice
  options:
  - text: Its exclusions
    correct: true
  - text: An unrelated delivery clause
    note: The exception can reverse eligibility.
- key: field-06
  concept: ai-search-trace
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An answer quotes 14 days. The model received the correct 30-day clause for this item. Which part needs
    inspection?
  reference_answer: The relevant clause reached the answer stage.
  format: choice
  options:
  - text: Use of supplied evidence
    correct: true
  - text: Index coverage alone
    note: The relevant clause reached the answer stage.
- key: field-07
  concept: when-to-fine-tune
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Agents need a consistent short tone across fixed categories. Reviewed examples and simple prompts have
    already failed. What trial is reasonable?
  reference_answer: Preserve independent evaluation for the comparison.
  format: choice
  options:
  - text: Tune on a clean training split
    correct: true
  - text: Train on the final benchmark
    note: Preserve independent evaluation for the comparison.
- key: field-08
  concept: keyword-and-embedding-search
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Two search methods find 6 and 9 products with 4 shared. How many unique products appear?
  reference_answer: Count the shared four once.
  format: numeric
  answer: 11
  tolerance: 0
- key: field-09
  concept: ai-chunks
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Two policy fragments cover 90 and 70 words with 10 shared positions. How many original word positions
    are covered?
  reference_answer: Subtract ten from the sum of the lengths.
  format: numeric
  answer: 150
  tolerance: 0
- key: field-10
  concept: ai-search-trace
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Ten incorrect replies include six where no passage was returned and one where the passage was dropped.
    How many received the correct text?
  reference_answer: Seven failures happened before the text arrived.
  format: numeric
  answer: 3
  tolerance: 0
---

## A store’s return policy {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about retrieval in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A store’s return policy {#read}
<!-- locator: Full text -->

Apply what you learned about retrieval in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
