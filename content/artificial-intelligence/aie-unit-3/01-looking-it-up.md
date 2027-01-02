---
slug: looking-it-up
title: Retrieval, look it up first
objectives:
- The scholarship amount changes every term. What should Front Desk consult at answer time?
concepts:
- retrieval-augmented-generation
exercises:
- key: desk-count
  concept: retrieval-augmented-generation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A lookup finds 9 documents and 7 have expired. How many are current if no future versions appear?
  answer: 2
  tolerance: 0
  reference_answer: 9 − 7 = 2.
  difficulty: 1
- key: desk-pair
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Current office location”?
  typed: false
  text: 'Category: {{Retrieve now}}'
  decoys:
  - Stable instruction
  reference_answer: “Current office location” belongs under “Retrieve now”. Retrieval finds passages for a question
    before the model writes.
  difficulty: 2
- key: desk-classify
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  format: order
  prompt: Use a changing source to answer a new request.
  reference_answer: Read the requested term → Filter documents to that term → Retrieve the relevant row from the
    filtered set → Draft a reply citing that row.
  difficulty: 2
  items:
  - Read the requested term
  - Filter documents to that term
  - Retrieve the relevant row from the filtered set
  - Draft a reply citing that row
- key: desk-repair
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  format: fix
  prompt: Retrieval, look it up first. Which statement needs repair?
  lines:
  - Prefer the remembered amount.
  - A current price list is available but the draft uses a price from last year.
  wrong: 0
  fix: Retrieve the effective price list.
  decoys:
  - Average the two prices.
  replies:
  - piece: Average the two prices.
    note: Only the effective list governs a new order.
  reference_answer: Only the effective list governs a new order.
  difficulty: 2
- key: desk-contrast
  concept: retrieval-augmented-generation
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two current policies apply to different campuses. What clue should narrow the search?
  options:
  - text: Student’s campus
    correct: true
  - text: Longest document
    note: Scope determines applicability.
  reference_answer: Scope determines applicability.
  difficulty: 3
- key: desk-transfer-case
  concept: retrieval-augmented-generation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A bus route changes during construction. What should a travel assistant consult?
  options:
  - text: The active service bulletin
    correct: true
  - text: Last winter’s training examples
    note: The bulletin reflects the temporary route.
  reference_answer: The bulletin reflects the temporary route.
  difficulty: 4
- key: retry-desk-classify
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  format: numeric
  prompt: The search returns 12 pages. Five are expired and three other pages concern another campus. How many candidates
    remain?
  answer: 4
  tolerance: 0
  reference_answer: 12 − 5 − 3 = 4.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  difficulty: 2
  prompt: A fee changes at midnight. A cache still serves the previous version. What should be checked?
  reference_answer: A cached source can be stale even if the original changed.
  format: choice
  options:
  - text: Cache freshness
    correct: true
  - text: Model spelling
    note: A cached source can be stale even if the original changed.
  case_of: desk-repair
- key: desk-rule
  concept: retrieval-augmented-generation
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A handbook changes overnight. What should be refreshed to make the edit searchable?
  reference_answer: The new passage needs to be available during search.
  format: blanks
  text: 'Answer: {{The document index}}'
  decoys:
  - The response font
- key: retrieval-augmented-generation-distinguish-1
  concept: retrieval-augmented-generation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: A sports club answers members with RAG, and the rule about guests has just changed. Put the events in
    order, from the change to the first answer with the new rule. One piece is not needed. Leave it out.
  items:
  - Replace the old page in the documents
  - Split the new page into chunks
  - Put the new chunks into the index
  - A search fetches them for a question
  - The model answers from these chunks
  decoys:
  - Train the model again on the new page
  replies:
  - piece: Train the model again on the new page
    note: That is fine-tuning. In RAG the model reads the new page in its prompt.
  - piece: Put the new chunks into the index
    before: Split the new page into chunks
    note: There are no chunks to store yet.
  - piece: A search fetches them for a question
    before: Put the new chunks into the index
    note: The search can only find what is in the index.
  reference_answer: RAG takes in a new fact by changing the documents and the index. The weights of the model stay
    as they are.
  difficulty: 3
retired:
- retrieval-augmented-generation-recall-1
- retrieval-augmented-generation-recall-2
- retrieval-augmented-generation-apply-1
- keyword-and-embedding-search-recall-1
- keyword-and-embedding-search-recall-2
- keyword-and-embedding-search-apply-1
- retrieval-augmented-generation-connect-1
- retrieval-augmented-generation-do-1
- retrieval-augmented-generation-do-2
- retrieval-augmented-generation-solve-3
- keyword-and-embedding-search-do-1
- keyword-and-embedding-search-do-2
- keyword-and-embedding-search-solve-3
- retrieval-augmented-generation-transfer-1
- keyword-and-embedding-search-distinguish-1
- keyword-and-embedding-search-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: retrieval-augmented-generation -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Retrieval finds passages for a question before the model writes. Filter by scope and effective date, pass the selected evidence with the request, and allow an unknown answer when nothing fits. This lets changing records be updated separately from the model. This pattern is called retrieval-augmented generation, or RAG. The search index is the directory of passages to look through.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Only the effective list governs a new order.

## Retrieval, look it up first {#read}
<!-- locator: Full text -->

**The scholarship amount changes every term. What should Front Desk consult at answer time?** Current award notice.

Retrieval finds passages for a question before the model writes. Filter by scope and effective date, pass the selected evidence with the request, and allow an unknown answer when nothing fits. This lets changing records be updated separately from the model. This pattern is called retrieval-augmented generation, or RAG. The search index is the directory of passages to look through.

### Worked example
1. Old table → Expired → Exclude
2. New table → Term matches → Use row
3. No match → No evidence → Ask office

### Review the claim
A current price list is available but the draft uses a price from last year. Retrieve the effective price list. Only the effective list governs a new order.

### Try another setting
A bus route changes during construction. What should a travel assistant consult? The active service bulletin. The bulletin reflects the temporary route.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
