---
slug: can-you-trust-the-score
title: How sure a test score is
objectives:
- Both versions score 90%. One faced ten independent cases, the other a thousand drawn the same way. Which estimate
  moves less after one changed result?
concepts:
- comparable-scores
exercises:
- key: desk-measure
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A score changes from 19 successes in 20 to 18 in 20. How many percentage points did it fall?
  answer: 5
  tolerance: 0
  reference_answer: 100 ÷ 20 = 5.
  difficulty: 2
- key: desk-pair
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Different random draw”?
  typed: false
  text: 'Category: {{Random variation}}'
  decoys:
  - Selection problem
  reference_answer: “Different random draw” belongs under “Random variation”. Report the number tested alongside
    the percentage.
  difficulty: 2
- key: desk-classify
  concept: comparable-scores
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Random variation” and which under “Selection problem”?
  groups:
    Random variation:
    - One flipped label
    Selection problem:
    - Only happy users
    - No night shifts
  reference_answer: “One flipped label” belongs under “Random variation”. The other examples fit “Selection problem”.
    Report the number tested alongside the percentage.
  difficulty: 2
- key: desk-repair
  concept: comparable-scores
  kind: check
  dimension: application
  format: fix
  prompt: How sure a test score is. Which statement needs repair?
  lines:
  - A million rows prove weekend quality.
  - Every test came from weekday users.
  wrong: 0
  fix: Measure weekend users separately.
  decoys:
  - Collect more weekday rows only.
  replies:
  - piece: Collect more weekday rows only.
    note: More observations cannot fill an empty group.
  reference_answer: More observations cannot fill an empty group.
  difficulty: 2
- key: desk-contrast
  concept: comparable-scores
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Version A got easier questions than B. Which comparison would be fairer?
  options:
  - text: Both on the same hidden requests
    correct: true
  - text: Each on its favorite requests
    note: Hold the mix constant to isolate the version change.
  reference_answer: Hold the mix constant to isolate the version change.
  difficulty: 3
- key: desk-transfer-case
  concept: comparable-scores
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A poll reports 100% satisfaction among four volunteers. What should accompany the headline?
  options:
  - text: Sample size and recruitment
    correct: true
  - text: An extra decimal place
    note: People who volunteer may differ from everyone else.
  reference_answer: People who volunteer may differ from everyone else.
  difficulty: 4
- key: retry-desk-classify
  concept: comparable-scores
  kind: check
  dimension: recall
  format: numeric
  prompt: One miss in 50 equal cases costs how many percentage points?
  answer: 2
  tolerance: 0
  reference_answer: 100 ÷ 50 = 2.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: comparable-scores
  kind: check
  dimension: application
  difficulty: 2
  prompt: A pilot goes from 8 correct answers in 10 to 9 in 10. Gain in percentage points?
  reference_answer: Each case accounts for ten points.
  format: numeric
  answer: 10
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A team changes the judge halfway through a comparison. What restores comparability?
  reference_answer: A moving measurement tool can imitate a change in quality.
  format: blanks
  text: 'Answer: {{Rescore both versions with one judge}}'
  decoys:
  - Keep both original scores
- key: comparable-scores-solve-4
  concept: comparable-scores
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A score has changed. What must have changed?
  groups:
    The judge:
    - The same saved answers get 88 in May and 82 in June
    The answers:
    - One unchanged judge gives the old answers 70 and the new ones 85
    Cannot tell:
    - A new tutor and a new judge arrive together, and the score rises from 80 to 86
  reference_answer: Look for the thing that stayed the same. If nothing stayed the same, you cannot tell.
  difficulty: 3
retired:
- judge-human-agreement-recall-1
- judge-human-agreement-recall-2
- judge-human-agreement-apply-1
- judge-human-agreement-apply-2
- comparable-scores-recall-1
- comparable-scores-recall-2
- comparable-scores-apply-1
- comparable-scores-apply-2
- comparable-scores-connect-1
- judge-human-agreement-do-1
- judge-human-agreement-do-2
- judge-human-agreement-solve-3
- judge-human-agreement-solve-4
- judge-human-agreement-solve-5
- comparable-scores-do-1
- comparable-scores-do-2
- comparable-scores-solve-3
- comparable-scores-solve-5
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: comparable-scores -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Report the number tested alongside the percentage. One flipped outcome moves a score by 100 divided by the sample size in percentage points. A large biased sample still gives a poor picture of excluded groups. Keep the judge fixed. If its standard changes, rescore both versions.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
More observations cannot fill an empty group.

## How sure a test score is {#read}
<!-- locator: Full text -->

**Both versions score 90%. One faced ten independent cases, the other a thousand drawn the same way. Which estimate moves less after one changed result?** The larger sample.

Report the number tested alongside the percentage. One flipped outcome moves a score by 100 divided by the sample size in percentage points. A large biased sample still gives a poor picture of excluded groups. Keep the judge fixed. If its standard changes, rescore both versions.

### Worked example
1. 9 of 10 → Flip one pass → 80%
2. 90 of 100 → Flip one pass → 89%
3. 900 of 1000 → Flip one pass → 89.9%

### Review the claim
Every test came from weekday users. Measure weekend users separately. More observations cannot fill an empty group.

### Try another setting
A poll reports 100% satisfaction among four volunteers. What should accompany the headline? Sample size and recruitment. People who volunteer may differ from everyone else.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
