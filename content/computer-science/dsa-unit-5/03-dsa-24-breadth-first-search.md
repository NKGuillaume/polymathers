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
  prompt: Order the steps to trace this case. Enqueue A at distance 0.
  items:
  - Enqueue A at distance 0
  - Discover B and C at distance 1
  - Discover D through B at distance 2
  reference_answer: Enqueue A at distance 0 → Discover B and C at distance 1 → Discover D through B at
    distance 2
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: A cycle would otherwise keep feeding the queue. A return edge to A could start the traversal
      over. Marking at discovery also prevents duplicate work on D.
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
  prompt: A message reaches all friends in one round and their friends in the next. A recipient first
    appears in round 4. Minimum hops?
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
  prompt: A goal is a direct neighbor of the start. In which BFS layer does it first appear if the start
    is layer zero?
  reference_answer: One edge advances one layer.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: breadth-first-search
  prompt: A reaches B and D. B reaches C. D reaches E and E reaches C. What is the minimum hop count from
    A to C?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The route through B is one hop shorter.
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
  prompt: An alert travels from S to A or B, then A to C and B to D. Both C and D reach E. How many unique
    vertices are discovered at distance two?
  reference_answer: C and D form that layer.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A goal is a direct neighbor of the start. In which BFS layer does it first appear if the start
    is layer zero?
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
  prompt: An alert travels from S to A or B, then A to C and B to D. Both C and D reach E. How many unique
    vertices are discovered at distance two?
  reference_answer: C and D form that layer.
  difficulty: 3
  format: numeric
  answer: 2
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
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Enqueue A at distance 0
  - Discover B and C at distance 1
  - Discover D through B at distance 2
  reference_answer: Enqueue A at distance 0 → Discover B and C at distance 1 → Discover D through B at
    distance 2
  difficulty: 2
  stage: apply
---

## Breadth-first search {#prediction}
<!-- locator: Breadth-first search -->
<!-- concept: breadth-first-search -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: breadth-first-search -->
<!-- short -->

Breadth-first search expands in layers. Mark vertices when enqueuing them so each enters once. The first discovered distance is shortest in edge count, which need not minimize minutes.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: breadth-first-search -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Mark each neighbor on discovery and skip repeats. A cycle would otherwise keep feeding the queue.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Why does the first distance to D already give its fewest hops?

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

### Compare the outcomes
A reaches B and C. Both reach D. Mark each stop on discovery. How often does D enter the queue?

1. Expand A → Add B and C → Queue B, C
2. Expand B → Add D → Queue C, D
3. Expand C → D already seen → Queue D

**Watch for this mistake.** A return edge to A could start the traversal over. Marking at discovery also prevents duplicate work on D.

**Think back.** Why does the first distance to D already give its fewest hops?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
