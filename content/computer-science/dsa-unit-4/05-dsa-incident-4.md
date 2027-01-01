---
slug: dsa-incident-4
title: 'Incident: A line instead of branches'
objectives:
- What does each step let you rule out?
concepts:
- dsa-tree-paths
exercises:
- key: case
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: Finding the newest order now takes a thousand checks.
  reference_answer: A height one below the node count leaves no branching.
  difficulty: 2
  format: steps
  code:
  - Keys arrive in increasing order
  - Every new key goes right
  - 'Height: 999 for 1,000 nodes'
  - Network latency unchanged
  solved:
  - The index has degenerated into a chain
  - 'Height: 999 for 1,000 nodes'
  - Rebalance and measure visited nodes. If paths shrink but latency stays high, profile the rest of the request.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The index has degenerated into a chain
    wrong:
    - t: The network delays each search
      note: A height one below the node count leaves no branching.
    reply: A height one below the node count leaves no branching.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: 'Height: 999 for 1,000 nodes'
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Rebalance and measure visited nodes. If paths shrink but latency stays high, profile the rest of the
      request.
    wrong:
    - t: Add a faster network link without measuring paths.
      note: A height one below the node count leaves no branching.
    reply: A height one below the node count leaves no branching.
- key: second-look
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A chain of 42 records has what height in edges?
  reference_answer: The first node is at depth zero.
  difficulty: 2
  format: numeric
  answer: 41
  tolerance: 0
  case_of: case
- key: evidence
  concept: dsa-tree-paths
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A chain of 42 records has what height in edges?
  reference_answer: The first node is at depth zero.
  difficulty: 2
  format: numeric
  answer: 41
  tolerance: 0
- key: postmortem
  concept: dsa-tree-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: A height one below the node count leaves no branching.
  difficulty: 2
  format: choice
  options:
  - text: Rebalance and measure visited nodes. If paths shrink but latency stays high, profile the rest of
      the request.
    correct: true
  - text: Add a faster network link without measuring paths.
    note: A height one below the node count leaves no branching.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: dsa-tree-paths -->
<!-- short -->

What does each step let you rule out?

What shape would force a search to visit nearly every order? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
A height one below the node count leaves no branching. Rebalance and measure visited nodes. If paths shrink but latency stays high, profile the rest of the request.

## A line instead of branches {#read}
<!-- locator: Full text -->

The order tree has turned into one long line.

A height one below the node count leaves no branching. Rebalance and measure visited nodes. If paths shrink but latency stays high, profile the rest of the request.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
