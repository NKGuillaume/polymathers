---
slug: dsa-incident-5
title: 'Incident: The refund shortcut'
objectives:
- What are the dots, and what are the lines?
concepts:
- dsa-graph-model
exercises:
- key: case
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: A refund changes a fare, but the route planner ignores it.
  reference_answer: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
  difficulty: 2
  format: steps
  code:
  - A to B costs 2, A to C costs 5
  - B is marked final at 2
  - C to B credits 6 units
  - 'Reported cheapest cost to B: 2'
  solved:
  - A later rebate can undercut a finalized cost
  - C to B credits 6 units
  - Allow repeated relaxation and check for negative cycles. If B still costs 2, inspect the credits.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A later rebate can undercut a finalized cost
    wrong:
    - t: The direct edge is missing
      note: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
    reply: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: C to B credits 6 units
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Allow repeated relaxation and check for negative cycles. If B still costs 2, inspect the credits.
    wrong:
    - t: Keep finalizing once and ignore refunds.
      note: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
    reply: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
- key: second-look
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: What is the cost through C including the refund?
  reference_answer: Five minus six equals negative one.
  difficulty: 2
  format: numeric
  answer: -1
  tolerance: 0
  case_of: case
- key: evidence
  concept: dsa-graph-model
  kind: end_check
  stage: recall
  dimension: recall
  prompt: What is the cost through C including the refund?
  reference_answer: Five minus six equals negative one.
  difficulty: 2
  format: numeric
  answer: -1
  tolerance: 0
- key: postmortem
  concept: dsa-graph-model
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
  difficulty: 2
  format: choice
  options:
  - text: Allow repeated relaxation and check for negative cycles. If B still costs 2, inspect the credits.
    correct: true
  - text: Keep finalizing once and ignore refunds.
    note: The route through C costs 5 minus 6. The nonnegative edge assumption failed.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: dsa-graph-model -->
<!-- short -->

What are the dots, and what are the lines?

Can the current fare rule make a settled trip cheaper later? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
The route through C costs 5 minus 6. The nonnegative edge assumption failed. Allow repeated relaxation and check for negative cycles. If B still costs 2, inspect the credits.

## The refund shortcut {#read}
<!-- locator: Full text -->

A refund makes one route’s cost negative, and the cheapest route comes out wrong.

The route through C costs 5 minus 6. The nonnegative edge assumption failed. Allow repeated relaxation and check for negative cycles. If B still costs 2, inspect the credits.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
