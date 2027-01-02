---
slug: aie-03-evaluating-open-answers
title: Define what “good” means
objectives:
- A demo sounds friendly but gives a wrong deadline. Which release rule catches this before launch?
concepts:
- evaluating-open-answers
exercises:
- key: desk-count
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A reply must pass all 5 required criteria. It misses one. How many mandatory failures are allowed for
    a pass?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 1
- key: desk-pair
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “No private data”?
  typed: false
  text: 'Category: {{Required}}'
  decoys:
  - Preferred
  reference_answer: “No private data” belongs under “Required”. Write acceptance criteria before comparing answers.
  difficulty: 2
- key: desk-classify
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Required” and which under “Preferred”?
  groups:
    Required:
    - Correct deadline
    Preferred:
    - Friendly greeting
    - Elegant phrasing
  reference_answer: “Correct deadline” belongs under “Required”. The other examples fit “Preferred”. Write acceptance
    criteria before comparing answers.
  difficulty: 2
- key: desk-repair
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: fix
  prompt: Define what “good” means. Which statement needs repair?
  lines:
  - Let a high style score offset missing consent.
  - The rubric requires consent for every send.
  wrong: 0
  fix: Reject any unapproved send.
  decoys:
  - Raise the weight on politeness.
  replies:
  - piece: Raise the weight on politeness.
    note: A weighted average can hide a violation. A mandatory check cannot be traded away.
  reference_answer: A weighted average can hide a violation. A mandatory check cannot be traded away.
  difficulty: 2
- key: desk-contrast
  concept: evaluating-open-answers
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A classifier must never expose names. What belongs alongside its average score?
  options:
  - text: Count of disclosures
    correct: true
  - text: Average word count
    note: A single disclosure can be unacceptable even if all other outputs are excellent.
  reference_answer: A single disclosure can be unacceptable even if all other outputs are excellent.
  difficulty: 3
- key: desk-transfer-case
  concept: evaluating-open-answers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two captions are equally accurate. What can break the tie after both meet the required reading level?
  options:
  - text: Reader preference
    correct: true
  - text: Dropping the accuracy check
    note: A preference can rank acceptable options without weakening the gate.
  reference_answer: A preference can rank acceptable options without weakening the gate.
  difficulty: 4
- key: retry-desk-classify
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: numeric
  prompt: Of 40 replies, 5 fail accuracy and 3 fail privacy. Two fail both. How many pass both rules?
  answer: 34
  tolerance: 0
  reference_answer: 40 − (5 + 3 − 2) = 34.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: evaluating-open-answers
  kind: check
  dimension: application
  difficulty: 2
  prompt: A team changes its scoring weights after seeing the winner. What restores a fair comparison?
  reference_answer: The original comparison guided the adjustment.
  format: choice
  options:
  - text: Freeze the rubric and use fresh cases
    correct: true
  - text: Keep adjusting until the favorite wins
    note: The original comparison guided the adjustment.
  case_of: desk-repair
- key: desk-rule
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A reply is concise but violates a mandatory rule. Is it eligible for ranking?
  reference_answer: Rank only replies that clear all hard requirements.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: evaluating-open-answers -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Write acceptance criteria before comparing answers. Separate conditions that must pass from preferences used to rank the survivors. For Front Desk, a correct date and no private data are mandatory even when readers love the prose.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A weighted average can hide a violation. A mandatory check cannot be traded away.

## Define what “good” means {#read}
<!-- locator: Full text -->

**A demo sounds friendly but gives a wrong deadline. Which release rule catches this before launch?** Require a verified date.

Write acceptance criteria before comparing answers. Separate conditions that must pass from preferences used to rank the survivors. For Front Desk, a correct date and no private data are mandatory even when readers love the prose.

### Worked example
1. Warm → Wrong date → Reject
2. Accurate → Leaks names → Reject
3. Clear → All gates pass → Eligible

### Review the claim
The rubric requires consent for every send. Reject any unapproved send. A weighted average can hide a violation. A mandatory check cannot be traded away.

### Try another setting
Two captions are equally accurate. What can break the tie after both meet the required reading level? Reader preference. A preference can rank acceptable options without weakening the gate.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
