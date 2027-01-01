---
slug: dsa-24-breadth-first-search
title: Breadth-first search
objectives:
- All roads cost one hop. Which frontier discipline reaches nearer stops first?
- One direct trip takes an hour and two short rides take ten minutes. What does BFS minimize?
concepts:
- breadth-first-search
exercises:
- key: trace
  concept: breadth-first-search
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Enqueue A at distance 0
  - Discover B and C at distance 1
  - Discover D through B at distance 2
  reference_answer: Enqueue A at distance 0 → Discover B and C at distance 1 → Discover D through B at distance
    2
  difficulty: 2
- key: measure
  concept: breadth-first-search
  kind: check
  dimension: application
  format: numeric
  prompt: The only edges are A to B, A to C, B to D and D to E. How many hops from A to E?
  answer: 3
  tolerance: 0
  reference_answer: Use A, B, D, E.
  difficulty: 2
- key: repair
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A cycle would otherwise keep feeding the queue.
  difficulty: 2
  format: fix
  lines:
  - Re-enqueue every previously visited neighbor
  - Breadth-first search expands in layers
  - The first discovered distance is shortest in edge count, which need not minimize minutes
  wrong: 0
  fix: Mark each neighbor on discovery and skip repeats
  decoys:
  - Mark the start but allow all other vertices back into the queue
  replies:
  - piece: Mark the start but allow all other vertices back into the queue
    note: A cycle would otherwise keep feeding the queue.
- key: decision
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: One direct trip takes an hour and two short rides take ten minutes. What does BFS minimize?
  reference_answer: The edges have unequal durations.
  difficulty: 2
  format: blanks
  text: My decision is {{Number of rides}}.
  decoys:
  - Travel time
  replies:
  - piece: Travel time
    note: The edges have unequal durations.
- key: new-case
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: A message reaches all friends in one round and their friends in the next. A recipient first appears
    in round 4. Minimum hops?
  reference_answer: Each round adds one edge.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: All roads cost one hop. Which frontier discipline reaches nearer stops first?
  reference_answer: A queue finishes older discoveries before newer ones.
  difficulty: 2
  format: choice
  options:
  - text: Stack
    note: A queue finishes older discoveries before newer ones.
  - text: FIFO queue
    correct: true
  case_of: trace
- key: another-measure
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: A goal is a direct neighbor of the start. In which BFS layer does it first appear if the start is
    layer zero?
  reference_answer: One edge advances one layer.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: One direct trip takes an hour and two short rides take ten minutes. What does BFS minimize?
  reference_answer: The edges have unequal durations.
  difficulty: 2
  format: choice
  options:
  - text: Number of rides
    correct: true
  - text: Travel time
    note: The edges have unequal durations.
  case_of: repair
- key: another-decision
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: The only edges are A to B, A to C, B to D and D to E. How many hops from A to E?
  reference_answer: Use A, B, D, E.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: All roads cost one hop. Which frontier discipline reaches nearer stops first?
  reference_answer: A queue finishes older discoveries before newer ones.
  difficulty: 2
  format: choice
  options:
  - text: Stack
    note: A queue finishes older discoveries before newer ones.
  - text: FIFO queue
    correct: true
  case_of: new-case
- key: count
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A goal is a direct neighbor of the start. In which BFS layer does it first appear if the start is
    layer zero?
  reference_answer: One edge advances one layer.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: breadth-first-search
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: One direct trip takes an hour and two short rides take ten minutes. What does BFS minimize?
  reference_answer: The edges have unequal durations.
  difficulty: 3
  format: choice
  options:
  - text: Number of rides
    correct: true
  - text: Travel time
    note: The edges have unequal durations.
- key: elsewhere
  concept: breadth-first-search
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A message reaches all friends in one round and their friends in the next. A recipient first appears
    in round 4. Minimum hops?
  reference_answer: Each round adds one edge.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
- key: first
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: All roads cost one hop. Which frontier discipline reaches nearer stops first?
  reference_answer: A queue finishes older discoveries before newer ones.
  difficulty: 2
  format: choice
  options:
  - text: Stack
    note: A queue finishes older discoveries before newer ones.
  - text: FIFO queue
    correct: true
- key: sequence
  concept: breadth-first-search
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Enqueue A at distance 0
  - Discover B and C at distance 1
  - Discover D through B at distance 2
  reference_answer: Enqueue A at distance 0 → Discover B and C at distance 1 → Discover D through B at distance
    2
  difficulty: 2
  stage: apply
---

## Breadth-first search {#prediction}
<!-- locator: Breadth-first search -->
<!-- concept: breadth-first-search -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: breadth-first-search -->
<!-- short -->

Breadth-first search expands in layers. Mark vertices when enqueuing them so each enters once. The first discovered distance is shortest in edge count, which need not minimize minutes.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: breadth-first-search -->
<!-- short -->

**All roads cost one hop. Which frontier discipline reaches nearer stops first?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Mark each neighbor on discovery and skip repeats. A cycle would otherwise keep feeding the queue.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The edges have unequal durations.

**Check your result.** A message reaches all friends in one round and their friends in the next. A recipient first appears in round 4. Minimum hops? 4. Each round adds one edge.

## Breadth-first search {#read}
<!-- locator: Full text -->

**All roads cost one hop. Which frontier discipline reaches nearer stops first?** A queue finishes older discoveries before newer ones.

Breadth-first search expands in layers. Mark vertices when enqueuing them so each enters once. The first discovered distance is shortest in edge count, which need not minimize minutes.

1. Enqueue A at distance 0
2. Discover B and C at distance 1
3. Discover D through B at distance 2

**The only edges are A to B, A to C, B to D and D to E. How many hops from A to E?** Use A, B, D, E.

Mark each neighbor on discovery and skip repeats. A cycle would otherwise keep feeding the queue.

**One direct trip takes an hour and two short rides take ten minutes. What does BFS minimize?** The edges have unequal durations.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
