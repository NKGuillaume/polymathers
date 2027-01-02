---
slug: judges-and-choices
title: Build a test set
objectives:
- A test contains 100 ordinary requests and no ambiguous ones. What should you add first to measure safe clarification?
concepts:
- own-evaluation-sets
exercises:
- key: desk-count
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A sample has 16 easy examples and 4 rare examples. What percent are rare?
  answer: 20
  tolerance: 0
  reference_answer: 4 ÷ 20 × 100 = 20.
  difficulty: 1
- key: desk-pair
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Failure analysis”?
  typed: false
  text: 'Category: {{Development}}'
  decoys:
  - Held out
  reference_answer: “Failure analysis” belongs under “Development”. A test set pairs each input with the behavior
    you expect.
  difficulty: 2
- key: desk-classify
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: order
  prompt: Keep related messages together and test only after development.
  reference_answer: Group messages by underlying request → Reserve whole groups for the final test → Develop on
    the remaining groups → Evaluate the frozen version on reserved groups.
  difficulty: 2
  items:
  - Group messages by underlying request
  - Reserve whole groups for the final test
  - Develop on the remaining groups
  - Evaluate the frozen version on reserved groups
- key: desk-repair
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: fix
  prompt: Build a test set. Which statement needs repair?
  lines:
  - Two copies of one ticket land in development and final evaluation.
  - Count the second as unseen.
  wrong: 1
  fix: Keep both in one split.
  decoys:
  - Change the surname in one copy.
  replies:
  - piece: Change the surname in one copy.
    note: A near copy can reward memorization. Group by underlying request before splitting.
  reference_answer: A near copy can reward memorization. Group by underlying request before splitting.
  difficulty: 2
- key: desk-contrast
  concept: own-evaluation-sets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: After seeing the final test results you rewrite the prompt. Which set can give a fresh estimate?
  options:
  - text: A newly sealed set
    correct: true
  - text: That same final set
    note: A result used to guide revisions is now development evidence.
  reference_answer: A result used to guide revisions is now development evidence.
  difficulty: 3
- key: desk-transfer-case
  concept: own-evaluation-sets
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A speech app trains on one recording per speaker. How do you test performance on new speakers?
  options:
  - text: Reserve entire speakers
    correct: true
  - text: Split each recording in half
    note: Both halves share a voice, so they cannot establish generalization to new speakers.
  reference_answer: Both halves share a voice, so they cannot establish generalization to new speakers.
  difficulty: 4
- key: retry-desk-classify
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: numeric
  prompt: From 80 distinct groups, reserve one quarter for final testing. How many remain for development?
  answer: 60
  tolerance: 0
  reference_answer: 80 − 80 ÷ 4 = 60.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: own-evaluation-sets
  kind: check
  dimension: application
  difficulty: 2
  prompt: A raw sample contains 60 copies of one email and 40 other distinct messages. How many distinct messages
    are there?
  reference_answer: One repeated message plus forty others.
  format: numeric
  answer: 41
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A designer inspects examples to pick better wording. Which split do they now belong to?
  reference_answer: The examples influenced a design decision.
  format: blanks
  text: 'Answer: {{Development}}'
  decoys:
  - Final holdout
- key: own-evaluation-sets-distinguish-1
  concept: own-evaluation-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A library picks a model to answer questions from its own readers. Which of these belong in its evaluation
    set, and which can only help to make a shortlist?
  groups:
    Evaluation set:
    - A reader question that failed last month
    - A rare request found in your own logs
    Only for a shortlist:
    - A public ranking of models on exam papers
    - A maker's score on a coding benchmark
  replies:
  - piece: A reader question that failed last month
    note: A real failure from your own work is just what the set should hold.
  - piece: A rare request found in your own logs
    note: Rare cases from real use belong in the set, as their own group.
  - piece: A public ranking of models on exam papers
    note: These are other people's cases for another task.
  - piece: A maker's score on a coding benchmark
    note: Coding tasks say little about questions from readers.
  reference_answer: An evaluation set holds your own cases with a way of marking them. Public scores measure other
    tasks.
  difficulty: 3
retired:
- ai-as-judge-recall-1
- ai-as-judge-recall-2
- ai-as-judge-apply-1
- own-evaluation-sets-recall-1
- own-evaluation-sets-recall-2
- own-evaluation-sets-apply-1
- ai-as-judge-connect-1
- ai-as-judge-do-1
- ai-as-judge-do-2
- ai-as-judge-solve-3
- own-evaluation-sets-do-1
- own-evaluation-sets-do-2
- own-evaluation-sets-solve-3
- ai-as-judge-distinguish-1
- ai-as-judge-transfer-1
- own-evaluation-sets-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: own-evaluation-sets -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A test set pairs each input with the behavior you expect. Include frequent requests, boundary cases and rare costly mistakes. Reserve unseen cases for a final check. Keep near duplicates together so a paraphrase cannot leak across the split.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A near copy can reward memorization. Group by underlying request before splitting.

## Build a test set {#read}
<!-- locator: Full text -->

**A test contains 100 ordinary requests and no ambiguous ones. What should you add first to measure safe clarification?** Questions missing a term.

A test set pairs each input with the behavior you expect. Include frequent requests, boundary cases and rare costly mistakes. Reserve unseen cases for a final check. Keep near duplicates together so a paraphrase cannot leak across the split.

### Worked example
1. Common → Term given → Answer
2. Ambiguous → Term missing → Clarify
3. Restricted → Private record → Decline

### Review the claim
Two copies of one ticket land in development and final evaluation. Keep both in one split. A near copy can reward memorization. Group by underlying request before splitting.

### Try another setting
A speech app trains on one recording per speaker. How do you test performance on new speakers? Reserve entire speakers. Both halves share a voice, so they cannot establish generalization to new speakers.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
