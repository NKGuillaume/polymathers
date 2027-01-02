---
slug: aie-18-chunks
title: Cutting documents into pieces
objectives:
- The refund rule and its exception land in separate search results. What should travel with the rule?
concepts:
- ai-chunks
exercises:
- key: desk-measure
  concept: ai-chunks
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Two chunks contain 120 tokens each and share a 20-token overlap. How many distinct original token positions
    do they cover?
  answer: 220
  tolerance: 0
  reference_answer: 120 × 2 − 20 = 220.
  difficulty: 2
- key: desk-pair
  concept: ai-chunks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Value and unit”?
  typed: false
  text: 'Category: {{Keep together}}'
  decoys:
  - Separate topics
  reference_answer: “Value and unit” belongs under “Keep together”. A chunk is a passage retrieved as one unit.
  difficulty: 2
- key: desk-classify
  concept: ai-chunks
  kind: check
  dimension: application
  format: order
  prompt: Preserve section context when preparing a policy index.
  reference_answer: Locate the heading boundaries → Split each identified section into passages → Attach each heading
    to its passages → Index the labeled passages.
  difficulty: 2
  items:
  - Locate the heading boundaries
  - Split each identified section into passages
  - Attach each heading to its passages
  - Index the labeled passages
- key: desk-repair
  concept: ai-chunks
  kind: check
  dimension: application
  format: fix
  prompt: Cutting documents into pieces. Which statement needs repair?
  lines:
  - A table row lists 30 with its column header left behind.
  - Treat 30 as a fee.
  wrong: 1
  fix: Include the header and units.
  decoys:
  - Guess that 30 means days.
  replies:
  - piece: Guess that 30 means days.
    note: Without the header, either reading may be wrong.
  reference_answer: Without the header, either reading may be wrong.
  difficulty: 2
- key: desk-contrast
  concept: ai-chunks
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A heading changes the scope of the next five clauses. What should each retrieved clause carry?
  options:
  - text: The relevant heading
    correct: true
  - text: The last page number alone
    note: A page number locates text without explaining its scope.
  reference_answer: A page number locates text without explaining its scope.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-chunks
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A lab instruction says “repeat this step”. Which extra context makes the cut usable?
  options:
  - text: The referenced step
    correct: true
  - text: An unrelated title page
    note: The phrase depends on what came immediately before.
  reference_answer: The phrase depends on what came immediately before.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-chunks
  kind: check
  dimension: recall
  format: numeric
  prompt: A 300-word text is divided into 3 equal pieces without overlap. Words per piece?
  answer: 100
  tolerance: 0
  reference_answer: 300 ÷ 3 = 100.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-chunks
  kind: check
  dimension: application
  difficulty: 2
  prompt: Four consecutive passages each have 50 tokens with no overlap. Total tokens?
  reference_answer: Four times fifty.
  format: numeric
  answer: 200
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-chunks
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What can excessive overlap add to a fixed context budget?
  reference_answer: Repeated material consumes the same limited window.
  format: blanks
  text: 'Answer: {{Repeated tokens}}'
  decoys:
  - Extra room for sources
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-chunks -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A chunk is a passage retrieved as one unit. Split at meaningful boundaries and carry headings along. Overlap can preserve neighboring context but repeats tokens. Test retrieval with a question whose answer depends on the exception.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Without the header, either reading may be wrong.

## Cutting documents into pieces {#read}
<!-- locator: Full text -->

**The refund rule and its exception land in separate search results. What should travel with the rule?** The exception and heading.

A chunk is a passage retrieved as one unit. Split at meaningful boundaries and carry headings along. Overlap can preserve neighboring context but repeats tokens. Test retrieval with a question whose answer depends on the exception.

### Worked example
1. Rule alone → Refund allowed → Too broad
2. Add exception → Final sale → Excluded
3. Add heading → Online only → Scope clear

### Review the claim
A table row lists 30 with its column header left behind. Include the header and units. Without the header, either reading may be wrong.

### Try another setting
A lab instruction says “repeat this step”. Which extra context makes the cut usable? The referenced step. The phrase depends on what came immediately before.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
