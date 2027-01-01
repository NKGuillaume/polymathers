---
slug: dsa-incident-1
title: 'Incident: Lunch rush'
objectives:
- What must you know about the orders first?
concepts:
- dsa-problem-contract
exercises:
- key: case
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: The app freezes at lunch.
  reference_answer: The test count matches one comparison for each distinct pair. A healthy index should approach
    twice the work.
  difficulty: 2
  format: steps
  code:
  - '100 orders: 4,950 pair tests'
  - '200 orders: 19,900 pair tests'
  - Each arrival scans all older IDs
  - 'Printer queue: empty'
  solved:
  - Repeated comparisons dominate
  - Each arrival scans all older IDs
  - Index IDs and replay twice the load. If lookups still quadruple, investigate collisions.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Repeated comparisons dominate
    wrong:
    - t: The printer is jammed
      note: The test count matches one comparison for each distinct pair. A healthy index should approach
        twice the work.
    reply: The test count matches one comparison for each distinct pair. A healthy index should approach twice
      the work.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: Each arrival scans all older IDs
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Index IDs and replay twice the load. If lookups still quadruple, investigate collisions.
    wrong:
    - t: Add a printer and skip the replay.
      note: The test count matches one comparison for each distinct pair. A healthy index should approach
        twice the work.
    reply: The test count matches one comparison for each distinct pair. A healthy index should approach twice
      the work.
- key: second-look
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: How many unique pairs occur among 10 orders?
  reference_answer: Nine plus eight down to one makes 45.
  difficulty: 2
  format: numeric
  answer: 45
  tolerance: 0
  case_of: case
- key: evidence
  concept: dsa-problem-contract
  kind: end_check
  stage: recall
  dimension: recall
  prompt: How many unique pairs occur among 10 orders?
  reference_answer: Nine plus eight down to one makes 45.
  difficulty: 2
  format: numeric
  answer: 45
  tolerance: 0
- key: postmortem
  concept: dsa-problem-contract
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: The test count matches one comparison for each distinct pair. A healthy index should approach
    twice the work.
  difficulty: 2
  format: choice
  options:
  - text: Index IDs and replay twice the load. If lookups still quadruple, investigate collisions.
    correct: true
  - text: Add a printer and skip the replay.
    note: The test count matches one comparison for each distinct pair. A healthy index should approach twice
      the work.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

What must you know about the orders first?

Which operation becomes expensive at the rush, and what would you count to prove it? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
The test count matches one comparison for each distinct pair. A healthy index should approach twice the work. Index IDs and replay twice the load. If lookups still quadruple, investigate collisions.

## Lunch rush {#read}
<!-- locator: Full text -->

The app freezes at lunch, because it compares every new order with every other one.

The test count matches one comparison for each distinct pair. A healthy index should approach twice the work. Index IDs and replay twice the load. If lookups still quadruple, investigate collisions.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
