---
slug: is-the-judge-fair
title: An AI as the grader
objectives:
- The grader prefers whichever answer appears first. What isolates that effect?
concepts:
- ai-as-judge
exercises:
- key: desk-measure
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Two reviewers agree on 36 of 45 labels. What percentage agree?
  answer: 80
  tolerance: 0
  reference_answer: 100 × 36 ÷ 45 = 80.
  difficulty: 2
- key: desk-pair
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Hide model names”?
  typed: false
  text: 'Category: {{Judge test}}'
  decoys:
  - Content change
  reference_answer: “Hide model names” belongs under “Judge test”. A model judge compares responses against a rubric.
  difficulty: 2
- key: desk-classify
  concept: ai-as-judge
  kind: check
  dimension: application
  format: order
  prompt: Test whether a grader keeps rewarding the first answer.
  reference_answer: Record the winner with A first → Reverse the order of that pair → Score the reversed pair →
    Compare both winners by answer ID.
  difficulty: 2
  items:
  - Record the winner with A first
  - Reverse the order of that pair
  - Score the reversed pair
  - Compare both winners by answer ID
- key: desk-repair
  concept: ai-as-judge
  kind: check
  dimension: application
  format: fix
  prompt: An AI as the grader. Which statement needs repair?
  lines:
  - A longer answer wins even though it changes the date.
  - Use length as proof of accuracy.
  wrong: 1
  fix: Check the date against the key.
  decoys:
  - Give more points for detail.
  replies:
  - piece: Give more points for detail.
    note: A fluent answer can still fail an exact requirement.
  reference_answer: A fluent answer can still fail an exact requirement.
  difficulty: 2
- key: desk-contrast
  concept: ai-as-judge
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A grader favors long responses. Which experiment isolates length?
  options:
  - text: Compare concise and padded versions with identical facts
    correct: true
  - text: Compare unrelated questions
    note: Change one feature while keeping the facts fixed.
  reference_answer: Change one feature while keeping the facts fixed.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-as-judge
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A writing contest suspects favoritism toward famous authors. Which rerun tests it?
  options:
  - text: Hide names and rescore the same work
    correct: true
  - text: Ask famous writers for new work
    note: Removing names holds the writing fixed.
  reference_answer: Removing names holds the writing fixed.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-as-judge
  kind: check
  dimension: recall
  format: numeric
  prompt: A judge matches a panel on 42 of 50 decisions. How many disagree?
  answer: 8
  tolerance: 0
  reference_answer: 50 − 42 = 8.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-as-judge
  kind: check
  dimension: application
  difficulty: 2
  prompt: A model and human both label the same item incorrectly. Did they agree?
  reference_answer: Measure accuracy against a separate reference.
  format: choice
  options:
  - text: Yes, agreement can include shared mistakes
    correct: true
  - text: No, agreement requires truth
    note: Measure accuracy against a separate reference.
  case_of: desk-repair
- key: desk-rule
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: An essay judge is asked which draft is clearer. What kind of judgment is this?
  reference_answer: A comparison selects a relative winner under a criterion.
  format: blanks
  text: 'Answer: {{Pairwise comparison}}'
  decoys:
  - Exact answer matching
retired:
- judge-bias-tests-recall-1
- judge-bias-tests-recall-2
- judge-bias-tests-apply-1
- score-or-compare-recall-1
- score-or-compare-recall-2
- score-or-compare-apply-1
- score-or-compare-apply-2
- score-or-compare-connect-1
- judge-bias-tests-do-1
- judge-bias-tests-do-2
- judge-bias-tests-solve-3
- judge-bias-tests-solve-4
- judge-bias-tests-solve-5
- score-or-compare-do-1
- score-or-compare-do-2
- score-or-compare-solve-3
- score-or-compare-solve-4
- score-or-compare-solve-5
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-as-judge -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A model judge compares responses against a rubric. Keep the content fixed and reverse the order to test position bias. Compare its labels with independent human decisions. Use deterministic checks for exact fields and review disagreements before trusting the judge.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A fluent answer can still fail an exact requirement.

## An AI as the grader {#read}
<!-- locator: Full text -->

**The grader prefers whichever answer appears first. What isolates that effect?** Swap their positions.

A model judge compares responses against a rubric. Keep the content fixed and reverse the order to test position bias. Compare its labels with independent human decisions. Use deterministic checks for exact fields and review disagreements before trusting the judge.

### Worked example
1. A first → A wins → Record A
2. B first → B wins → Order effect
3. Blind review → Facts tied → Investigate

### Review the claim
A longer answer wins even though it changes the date. Check the date against the key. A fluent answer can still fail an exact requirement.

### Try another setting
A writing contest suspects favoritism toward famous authors. Which rerun tests it? Hide names and rescore the same work. Removing names holds the writing fixed.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
