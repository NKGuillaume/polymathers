---
slug: calc-incident-3
title: 'Incident: Different answers every run'
objectives:
- What does this training curve rule out?
concepts:
- local-global-minimums
- gradient-descent
exercises:
- key: case
  concept: local-global-minimums
  kind: check
  dimension: application
  format: steps
  reference_answer: See the solved steps for the correct diagnosis.
  difficulty: 2
  prompt: The same training code reaches a different answer every time it runs.
  code:
  - Same code and data
  - Different random starts
  - Final losses differ by more than 2
  - No early stopping difference
  solved:
  - Different basins were reached
  - Final losses differ by more than 2
  - Fix the random seed or try multiple starts and keep the best
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Different basins were reached
    wrong:
    - t: The code is non-deterministic in a bug
      note: Random starts explain different basins.
    reply: Different starts land in different local minimums.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 3
    miss: Look for differing final losses from different starts.
    reply: Final losses differ by more than 2
  - kind: choice
    ask: Choose an action and a check that could prove you wrong.
    right:
    - Fix the random seed or try multiple starts and keep the best
    wrong:
    - t: Rerun with the same start and expect a new answer
      note: Same start should give the same path.
    reply: Same start should give the same path; different starts explain the spread.
- key: second-look
  concept: local-global-minimums
  kind: check
  dimension: application
  format: numeric
  prompt: Two runs end at losses 3 and 5. How many distinct basins at least?
  answer: 2
  tolerance: 0
  reference_answer: Different losses imply different basins.
  difficulty: 2
  case_of: case
- key: evidence
  concept: local-global-minimums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Two runs end at losses 3 and 5. How many distinct basins at least?
  reference_answer: Different losses imply different basins.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: postmortem
  concept: local-global-minimums
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Same start should give the same path; different starts explain the spread.
  difficulty: 2
  format: choice
  options:
  - text: Fix the random seed or try multiple starts and keep the best
    correct: true
  - text: Rerun with the same start and expect a new answer
    note: Same start should give the same path.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: local-global-minimums -->
<!-- short -->

What does this training curve rule out?

Read the behavior, make a claim, identify evidence and test your fix.

<!-- task: case -->

### After the incident
Same start should give the same path; different starts explain the spread. Different starts land in different local minimums.

## Different answers every run {#read}
<!-- locator: Full text -->

The same training code reaches a different answer every time it runs.

Same start should give the same path; different starts explain the spread. Different starts land in different local minimums.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
