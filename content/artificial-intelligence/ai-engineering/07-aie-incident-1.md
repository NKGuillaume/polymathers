---
slug: aie-incident-1
title: 'Incident: Popular but less accurate'
objectives:
- Date accuracy fell on a fixed set
concepts:
- evaluating-open-answers
exercises:
- key: case
  concept: evaluating-open-answers
  kind: check
  format: steps
  dimension: analysis
  prompt: Students like the new Front Desk. Its benchmark fell. Find the regression before choosing a version.
  code:
  - Satisfaction 70% to 94%
  - Same 50 cases, same labels
  - Correct dates 49 to 41
  - Median response time unchanged
  reference_answer: The same cases lost eight correct dates. Preference measures a different outcome.
  difficulty: 3
  solved:
  - Date accuracy fell on a fixed set
  - Correct dates 49 to 41
  - Read the questions it used to get right and now misses
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - Date accuracy fell on a fixed set
    wrong:
    - t: The students can’t be telling the truth
      note: They say that they like it, and that can be true. It’s just another question.
    - t: The new version is better in every way
      note: Look at the dates. Something got worse.
    reply: The same cases lost eight correct dates. Preference measures a different outcome.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 3
    miss: Find the observation that directly tests the claim.
    reply: Correct dates 49 to 41
  - kind: choice
    ask: What would you change and retest?
    right:
    - Read the questions it used to get right and now misses
    wrong:
    - t: Release it, since the students like it so much
      note: They’d like it less with a missed deadline.
    - t: Write 50 new questions and forget the old ones
      note: Then you can’t compare the two versions anymore.
    reply: At least eight questions got worse. What do they have in common? After the repair, run the same 50 again.
- key: retry-case
  concept: evaluating-open-answers
  kind: check
  dimension: application
  difficulty: 2
  prompt: Which metric tests factual quality directly?
  reference_answer: You can only count right answers if you know the right answers.
  format: choice
  options:
  - text: Correct dates on questions with a known answer
    correct: true
  - text: Thumbs up after the greeting
    note: That measures how people feel about it.
  - text: How long the answers are
    note: Long answers can have wrong dates, too.
  case_of: case
- key: evidence
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many percentage points did date accuracy fall?
  reference_answer: Eight out of fifty is sixteen percentage points.
  format: numeric
  answer: 16
  tolerance: 0
- key: challenge
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A revised assistant gains 20 likes but fails one required privacy test. Which result blocks release?
  reference_answer: Musts come first. Likes only count among versions that pass them.
  format: choice
  options:
  - text: The privacy failure
    correct: true
  - text: The 20 new likes, as they’re more
    note: 20 to 1 sounds clear. But a must isn’t a vote.
  - text: Neither, they cancel each other out
    note: A must can’t be paid for with likes.
---

## Popular but less accurate {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## Popular but less accurate {#read}
<!-- locator: Full text -->

Students like the new Front Desk. Its benchmark fell. Find the regression before choosing a version.

- Satisfaction 70% to 94%
- Same 50 cases, same labels
- Correct dates 49 to 41
- Median response time unchanged

**Finding.** The same cases lost eight correct dates. Preference measures a different outcome. Read the questions that the old version got right and the new one misses. Look for what they have in common, such as a missing semester. After the repair, run the same 50 questions again.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) on why you need more than user ratings.
