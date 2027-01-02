---
slug: aie-17-keyword-and-embedding-search
title: Keyword search and meaning search
objectives:
- Which search is the strongest first step for an exact course code, CS-451?
concepts:
- keyword-and-embedding-search
exercises:
- key: desk-measure
  concept: keyword-and-embedding-search
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Keyword search finds 8 pages and meaning search finds 7. Three are in both sets. How many distinct pages
    are in the union?
  answer: 12
  tolerance: 0
  reference_answer: 8 + 7 − 3 = 12.
  difficulty: 2
- key: desk-pair
  concept: keyword-and-embedding-search
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Ticket ID”?
  typed: false
  text: 'Category: {{Exact lookup}}'
  decoys:
  - Meaning lookup
  reference_answer: “Ticket ID” belongs under “Exact lookup”. Keyword search rewards matching terms.
  difficulty: 2
- key: desk-classify
  concept: keyword-and-embedding-search
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Exact lookup” and which under “Meaning lookup”?
  groups:
    Exact lookup:
    - Serial number
    Meaning lookup:
    - Paraphrased symptom
    - Vague topic description
  reference_answer: “Serial number” belongs under “Exact lookup”. The other examples fit “Meaning lookup”. Keyword
    search rewards matching terms.
  difficulty: 2
- key: desk-repair
  concept: keyword-and-embedding-search
  kind: check
  dimension: application
  format: fix
  prompt: Keyword search and meaning search. Which statement needs repair?
  lines:
  - Use the nearest-looking result.
  - A user asks for invoice AB17. Search returns a related invoice AB71.
  wrong: 0
  fix: Require an exact invoice ID.
  decoys:
  - Keep the top semantic match regardless of ID.
  replies:
  - piece: Keep the top semantic match regardless of ID.
    note: A transposed ID selects a different record.
  reference_answer: A transposed ID selects a different record.
  difficulty: 2
- key: desk-contrast
  concept: keyword-and-embedding-search
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A student writes “funding” instead of “bursary”. Which lookup can bridge wording?
  options:
  - text: Semantic retrieval
    correct: true
  - text: Exact phrase only
    note: Similar meanings can share few terms.
  reference_answer: Similar meanings can share few terms.
  difficulty: 3
- key: desk-transfer-case
  concept: keyword-and-embedding-search
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A customer describes a broken zipper as “the teeth split apart”. Which second pass can recover missing
    synonyms?
  options:
  - text: Search by meaning
    correct: true
  - text: Require the word zipper
    note: The description can match the concept without the exact word.
  reference_answer: The description can match the concept without the exact word.
  difficulty: 4
- key: retry-desk-classify
  concept: keyword-and-embedding-search
  kind: check
  dimension: recall
  format: numeric
  prompt: A search returns 14 results including 4 duplicates beyond the first copy. How many distinct items remain?
  answer: 10
  tolerance: 0
  reference_answer: 14 − 4 = 10.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: keyword-and-embedding-search
  kind: check
  dimension: application
  difficulty: 2
  prompt: A hybrid lookup deduplicates by stable document ID. Three matches share one ID. How many records remain?
  reference_answer: One ID represents one document here.
  format: numeric
  answer: 1
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: keyword-and-embedding-search
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Which search can retrieve related ideas written with different vocabulary?
  reference_answer: A semantic ranking can connect paraphrases.
  format: blanks
  text: 'Answer: {{Meaning search}}'
  decoys:
  - Exact phrase matching alone
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: keyword-and-embedding-search -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Keyword search rewards matching terms. Semantic search can recover paraphrases. A hybrid search combines candidates from both and ranks them. Preserve exact identifiers as constraints when a neighboring code would change the answer.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A transposed ID selects a different record.

## Keyword search and meaning search {#read}
<!-- locator: Full text -->

**Which search is the strongest first step for an exact course code, CS-451?** Exact identifier lookup.

Keyword search rewards matching terms. Semantic search can recover paraphrases. A hybrid search combines candidates from both and ranks them. Preserve exact identifiers as constraints when a neighboring code would change the answer.

### Worked example
1. CS-451 → Exact key → One course
2. Learn to code → Meaning → Several hits
3. Both clues → Filter ID → Check syllabus

### Review the claim
A user asks for invoice AB17. Search returns a related invoice AB71. Require an exact invoice ID. A transposed ID selects a different record.

### Try another setting
A customer describes a broken zipper as “the teeth split apart”. Which second pass can recover missing synonyms? Search by meaning. The description can match the concept without the exact word.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
