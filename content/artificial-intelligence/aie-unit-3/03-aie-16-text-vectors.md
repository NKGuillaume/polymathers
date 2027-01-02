---
slug: aie-16-text-vectors
title: Embeddings
objectives:
- A student asks how to pay less. Which topic might a meaning search find despite no shared words?
concepts:
- ai-text-vectors
exercises:
- key: desk-measure
  concept: ai-text-vectors
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: For vectors (2, 1) and (3, 4), what is the raw dot product before normalization?
  answer: 10
  tolerance: 0
  reference_answer: 2 × 3 + 1 × 4 = 10.
  difficulty: 2
- key: desk-pair
  concept: ai-text-vectors
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Document vector”?
  typed: false
  text: 'Category: {{Similarity input}}'
  decoys:
  - Separate filter
  reference_answer: “Document vector” belongs under “Similarity input”. An embedding represents text as a list of
    numbers.
  difficulty: 2
- key: desk-classify
  concept: ai-text-vectors
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Similarity input” and which under “Separate filter”?
  groups:
    Similarity input:
    - Query vector
    Separate filter:
    - Reader permission
    - Expiry date
  reference_answer: “Query vector” belongs under “Similarity input”. The other examples fit “Separate filter”. An
    embedding represents text as a list of numbers.
  difficulty: 2
- key: desk-repair
  concept: ai-text-vectors
  kind: check
  dimension: application
  format: fix
  prompt: Embeddings. Which statement needs repair?
  lines:
  - An expired notice has the highest similarity score.
  - Treat similarity as proof of validity.
  wrong: 1
  fix: Check the effective date separately.
  decoys:
  - Use the highest score as a probability of truth.
  replies:
  - piece: Use the highest score as a probability of truth.
    note: A ranking score measures closeness under a model, not validity.
  reference_answer: A ranking score measures closeness under a model, not validity.
  difficulty: 2
- key: desk-contrast
  concept: ai-text-vectors
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two passages have the same similarity score but different publication dates. What can that score establish?
  options:
  - text: A ranking tie
    correct: true
  - text: Both are current
    note: Currency is a separate attribute.
  reference_answer: Currency is a separate attribute.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-text-vectors
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two reviews use almost identical words but one includes “never”. What should you inspect before assigning
    sentiment?
  options:
  - text: The negation in the full sentence
    correct: true
  - text: Only their vector distance
    note: Nearby wording can reverse a judgment.
  reference_answer: Nearby wording can reverse a judgment.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-text-vectors
  kind: check
  dimension: recall
  format: numeric
  prompt: What is the dot product of (1, 0) and (0, 1)?
  answer: 0
  tolerance: 0
  reference_answer: 1 × 0 + 0 × 1 = 0.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-text-vectors
  kind: check
  dimension: application
  difficulty: 2
  prompt: Which candidate has the larger dot product with (1, 0)?
  reference_answer: Only the first coordinate contributes here.
  format: choice
  options:
  - text: (3, 1)
    correct: true
  - text: (2, 9)
    note: Only the first coordinate contributes here.
  case_of: desk-repair
- key: desk-rule
  concept: ai-text-vectors
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: When two unit vectors point the same way, what is their dot product?
  reference_answer: Equal unit vectors have a sum of squared coordinates of one.
  format: numeric
  answer: 1
  tolerance: 0
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-text-vectors -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

An embedding represents text as a list of numbers. A similarity measure ranks nearby representations. With unit-length vectors, the dot product is the sum of matching coordinate products. Close meanings can still disagree about an exception.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A ranking score measures closeness under a model, not validity.

## Embeddings {#read}
<!-- locator: Full text -->

**A student asks how to pay less. Which topic might a meaning search find despite no shared words?** Tuition discounts.

An embedding represents text as a list of numbers. A similarity measure ranks nearby representations. With unit-length vectors, the dot product is the sum of matching coordinate products. Close meanings can still disagree about an exception.

### Worked example
1. Query (1,0) → Match (1,0) → Score 1
2. Query (1,0) → Side (0,1) → Score 0
3. Query (1,0) → Opposite → Score -1

### Review the claim
An expired notice has the highest similarity score. Check the effective date separately. A ranking score measures closeness under a model, not validity.

### Try another setting
Two reviews use almost identical words but one includes “never”. What should you inspect before assigning sentiment? The negation in the full sentence. Nearby wording can reverse a judgment.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
