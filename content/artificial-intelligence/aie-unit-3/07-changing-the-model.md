---
slug: changing-the-model
title: When to fine-tune
objectives:
- An assistant repeatedly breaks a stable house style despite good examples. Which change merits a controlled trial
  when you have reviewed training pairs?
concepts:
- when-to-fine-tune
exercises:
- key: desk-measure
  concept: when-to-fine-tune
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: From 300 examples, discard 40 duplicates and 20 other bad labels. Reserve 60 clean cases. How many remain
    for training?
  answer: 180
  tolerance: 0
  reference_answer: 300 − 40 − 20 − 60 = 180.
  difficulty: 2
- key: desk-pair
  concept: when-to-fine-tune
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Repeated label convention”?
  typed: false
  text: 'Category: {{Tuning candidate}}'
  decoys:
  - Lookup candidate
  reference_answer: “Repeated label convention” belongs under “Tuning candidate”. Fine-tuning updates an existing
    model using examples.
  difficulty: 2
- key: desk-classify
  concept: when-to-fine-tune
  kind: check
  dimension: application
  format: order
  prompt: Evaluate adaptation without exposing the exam to training.
  reference_answer: Group near duplicates → Set aside complete groups → Tune on the remaining groups → Score the
    tuned model on the held-out groups.
  difficulty: 2
  items:
  - Group near duplicates
  - Set aside complete groups
  - Tune on the remaining groups
  - Score the tuned model on the held-out groups
- key: desk-repair
  concept: when-to-fine-tune
  kind: check
  dimension: application
  format: fix
  prompt: When to fine-tune. Which statement needs repair?
  lines:
  - A team includes its final exam examples in training.
  - Use the same exam for the launch claim.
  wrong: 1
  fix: Reserve a fresh independent exam.
  decoys:
  - Shuffle the leaked exam again.
  replies:
  - piece: Shuffle the leaked exam again.
    note: Shuffling keeps the very examples the model already saw.
  reference_answer: Shuffling keeps the very examples the model already saw.
  difficulty: 2
- key: desk-contrast
  concept: when-to-fine-tune
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A tuned version looks better only on training examples. What could expose memorization?
  options:
  - text: An untouched sample
    correct: true
  - text: The same examples reordered
    note: Seen examples cannot show how it handles fresh work.
  reference_answer: Seen examples cannot show how it handles fresh work.
  difficulty: 3
- key: desk-transfer-case
  concept: when-to-fine-tune
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A service changes its available inventory every minute. What should power stock answers?
  options:
  - text: A live inventory lookup
    correct: true
  - text: Monthly fine-tuning alone
    note: A training snapshot cannot reflect each sale.
  reference_answer: A training snapshot cannot reflect each sale.
  difficulty: 4
- key: retry-desk-classify
  concept: when-to-fine-tune
  kind: check
  dimension: recall
  format: numeric
  prompt: A training collection of 500 pairs contains 10% duplicates. How many duplicate pairs must be removed?
  answer: 50
  tolerance: 0
  reference_answer: 500 × 0.1 = 50.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: when-to-fine-tune
  kind: check
  dimension: application
  difficulty: 2
  prompt: A review finds 9 incorrect target labels in 90 training pairs. What percent need repair?
  reference_answer: Nine out of ninety is one tenth.
  format: numeric
  answer: 10
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: when-to-fine-tune
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What does fine-tuning change directly?
  reference_answer: Training adjusts behavior through parameters.
  format: blanks
  text: 'Answer: {{Model parameters}}'
  decoys:
  - The current contents of an external database
- key: when-to-fine-tune-transfer-1
  concept: when-to-fine-tune
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A model is fine-tuned to write legal letters, and its pass rate on letters rises from 40% to 90%. It used
    to pass 46 of 50 translation cases. Now it passes 37 of them. By how many percentage points did the translation
    pass rate fall?
  answer: 18
  tolerance: 0
  unit: points
  reference_answer: 46/50 is 92% and 37/50 is 74%, a fall of 18 points. Training for one task can weaken others,
    so test the old ones too.
  difficulty: 3
retired:
- when-to-fine-tune-recall-1
- when-to-fine-tune-recall-2
- when-to-fine-tune-apply-1
- fine-tuning-data-recall-1
- fine-tuning-data-recall-2
- fine-tuning-data-apply-1
- when-to-fine-tune-connect-1
- when-to-fine-tune-do-1
- when-to-fine-tune-do-2
- when-to-fine-tune-solve-3
- fine-tuning-data-do-1
- fine-tuning-data-do-2
- fine-tuning-data-solve-3
- when-to-fine-tune-distinguish-1
- fine-tuning-data-distinguish-1
- fine-tuning-data-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: when-to-fine-tune -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Fine-tuning updates an existing model using examples. It can help a stable behavior after simpler approaches fail. Remove near duplicates, check labels and compare against the original on unseen cases. Keep changing facts in a source you can refresh.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Shuffling keeps the very examples the model already saw.

## When to fine-tune {#read}
<!-- locator: Full text -->

**An assistant repeatedly breaks a stable house style despite good examples. Which change merits a controlled trial when you have reviewed training pairs?** Fine-tune the existing model.

Fine-tuning updates an existing model using examples. It can help a stable behavior after simpler approaches fail. Remove near duplicates, check labels and compare against the original on unseen cases. Keep changing facts in a source you can refresh.

### Worked example
1. Missing fact → New calendar → Retrieve
2. Unclear task → Add example → Retest
3. Stable pattern → Clean pairs → Trial tuning

### Review the claim
A team includes its final exam examples in training. Reserve a fresh independent exam. Shuffling keeps the very examples the model already saw.

### Try another setting
A service changes its available inventory every minute. What should power stock answers? A live inventory lookup. A training snapshot cannot reflect each sale.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
