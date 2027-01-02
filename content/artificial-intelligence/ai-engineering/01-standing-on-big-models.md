---
slug: standing-on-big-models
title: Predicting the next piece of text
objectives:
- Front Desk predicts “Friday” with 70% after “Forms are due…”. What does 70% describe?
concepts:
- token-sampling
exercises:
- key: desk-measure
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Out of 100 draws, the next token is May 62 times and June 31 times. How many draws produced something
    else?
  answer: 7
  tolerance: 0
  reference_answer: 100 − 62 − 31 = 7.
  difficulty: 2
- key: desk-pair
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Top token score”?
  typed: false
  text: 'Category: {{Model output}}'
  decoys:
  - Outside evidence
  reference_answer: “Top token score” belongs under “Model output”. A token is a piece of text.
  difficulty: 2
- key: desk-classify
  concept: token-sampling
  kind: check
  dimension: application
  format: order
  prompt: Trace two steps of text generation from an empty output.
  reference_answer: Score possible first tokens → Pick a first token → Add the chosen token to context → Score the
    next token using that context.
  difficulty: 2
  items:
  - Score possible first tokens
  - Pick a first token
  - Add the chosen token to context
  - Score the next token using that context
- key: desk-repair
  concept: token-sampling
  kind: check
  dimension: application
  format: fix
  prompt: Predicting the next piece of text. Which statement needs repair?
  lines:
  - In this toy vocabulary, May has a 90% next-token score.
  - The deadline is in May with 90% certainty.
  wrong: 1
  fix: May leads the continuations.
  decoys:
  - Nine out of ten calendars agree.
  replies:
  - piece: Nine out of ten calendars agree.
    note: Only the model was measured. No calendar was checked.
  reference_answer: Only the model was measured. No calendar was checked.
  difficulty: 2
- key: desk-contrast
  concept: token-sampling
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two most likely outputs differ by a tiny margin. What can change from one random draw to another?
  options:
  - text: The selected token
    correct: true
  - text: The posted deadline
    note: Sampling changes text. It has no effect on the calendar.
  reference_answer: Sampling changes text. It has no effect on the calendar.
  difficulty: 3
- key: desk-transfer-case
  concept: token-sampling
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A phone often completes “meet at” with “six”. What confirms the actual time?
  options:
  - text: The invitation
    correct: true
  - text: Another autocomplete run
    note: The invitation records the agreement. Repetition measures a habit.
  reference_answer: The invitation records the agreement. Repetition measures a habit.
  difficulty: 4
- key: retry-desk-classify
  concept: token-sampling
  kind: check
  dimension: recall
  format: numeric
  prompt: A sampler keeps the top two of 8 candidate tokens. How many are excluded?
  answer: 6
  tolerance: 0
  reference_answer: 8 − 2 = 6.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: token-sampling
  kind: check
  dimension: application
  difficulty: 2
  prompt: If the most likely word is always chosen, what happens at a tie?
  reference_answer: Equal scores alone do not pick one word.
  format: choice
  options:
  - text: A tie rule is needed
    correct: true
  - text: The facts decide automatically
    note: Equal scores alone do not pick one word.
  case_of: desk-repair
- key: desk-rule
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: When sampling, can a token with 20% probability be picked instead of the 80% favorite?
  reference_answer: The lower probability still gives it a chance.
  format: blanks
  text: 'Answer: {{Yes}}'
  decoys:
  - Never
- key: token-sampling-distinguish-1
  concept: token-sampling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: At step A, four tokens have the probabilities 0.9, 0.05, 0.03 and 0.02. At step B they have 0.3, 0.25,
    0.25 and 0.2. Compare top-k with k = 3 and top-p with p = 0.85.
  text: Top-k keeps {{3}} tokens at each of the two steps. Top-p keeps {{1}} at step A and {{4}} at step B.
  decoys:
  - '2'
  - '0.85'
  replies:
  - piece: '1'
    gap: 1
    note: That is top-p at step A. Top-k keeps k tokens, however likely they are.
  - piece: '3'
    gap: 2
    note: Top-p has no fixed number. The first token alone already reaches 0.85.
  - piece: '3'
    gap: 3
    note: The first three add up to 0.8, which is still below 0.85.
  - piece: '2'
    gap: 3
    note: The first two add up to only 0.55.
  reference_answer: Top-k keeps a fixed number. Top-p keeps few tokens when one is very likely, and more when the
    probabilities are close together.
  difficulty: 3
retired:
- building-on-foundation-models-recall-1
- building-on-foundation-models-recall-2
- building-on-foundation-models-apply-1
- token-sampling-recall-1
- token-sampling-recall-2
- token-sampling-apply-1
- building-on-foundation-models-connect-1
- building-on-foundation-models-do-1
- building-on-foundation-models-do-2
- building-on-foundation-models-solve-3
- token-sampling-do-1
- token-sampling-do-2
- token-sampling-solve-3
- building-on-foundation-models-distinguish-1
- building-on-foundation-models-transfer-1
- token-sampling-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: token-sampling -->
<!-- short -->

Front Desk is a fictional campus assistant. All examples use simulated records.

<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A token is a piece of text. A language model assigns chances to possible next tokens, chooses one, then repeats with that piece added. Always taking the top token can make a wrong answer repeat perfectly. Top-k retains a fixed number of candidates. Top-p takes the smallest most-likely group reaching a chosen total probability.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Only the model was measured. No calendar was checked.

## Predicting the next piece of text {#read}
<!-- locator: Full text -->

**Front Desk predicts “Friday” with 70% after “Forms are due…”. What does 70% describe?** The next text fragment.

A token is a piece of text. A language model assigns chances to possible next tokens, chooses one, then repeats with that piece added. Always taking the top token can make a wrong answer repeat perfectly. Top-k retains a fixed number of candidates. Top-p takes the smallest most-likely group reaching a chosen total probability.

### Worked example
1. No calendar → Friday 70% → Top pick Fri
2. Add notice → Monday 85% → Top pick Mon
3. Sample once → Friday 15% → Still possible

### Review the claim
In this toy vocabulary, May has a 90% next-token score. May leads the continuations. Only the model was measured. No calendar was checked.

### Try another setting
A phone often completes “meet at” with “six”. What confirms the actual time? The invitation. The invitation records the agreement. Repetition measures a habit.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
