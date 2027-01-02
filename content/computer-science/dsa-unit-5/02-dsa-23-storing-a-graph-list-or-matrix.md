---
slug: dsa-23-storing-a-graph-list-or-matrix
title: 'Storing a graph: list or matrix'
objectives:
- A map has a million stops and only two exits per stop. Which avoids reserving space for every possible
  pair?
- Which structure checks one named edge by reading a single indexed cell?
concepts:
- dsa-graph-storage
exercises:
- key: trace
  concept: dsa-graph-storage
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Label three stops A, B, C.
  items:
  - Label three stops A, B, C
  - Record A to B and A to C
  - Read A’s row as [0, 1, 1]
  reference_answer: Label three stops A, B, C → Record A to B and A to C → Read A’s row as [0, 1, 1]
  difficulty: 2
- key: measure
  concept: dsa-graph-storage
  kind: check
  dimension: application
  format: numeric
  prompt: How many entries does a full matrix need for 12 stops including diagonal cells?
  answer: 144
  tolerance: 0
  reference_answer: There are twelve rows of twelve.
  difficulty: 2
- key: repair
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Either endpoint must be able to discover the link.
  difficulty: 2
  format: fix
  lines:
  - A dense matrix reserves V² cells and gives direct edge tests
  - Lists take O(V + E) space and let you enumerate existing neighbors without scanning every vertex
  - Store an undirected edge in only one endpoint’s neighbor list
  wrong: 2
  fix: Add each endpoint to the other list
  decoys:
  - Record the edge only at the smaller endpoint
  replies:
  - piece: Record the edge only at the smaller endpoint
    note: Either endpoint must be able to discover the link. A search starting at B fails if only A lists
      the road. Store both directions for this representation.
- key: decision
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: Which structure checks one named edge by reading a single indexed cell?
  reference_answer: A list can require a scan.
  difficulty: 2
  format: blanks
  text: My decision is {{Matrix}}.
  decoys:
  - Unsorted neighbor list
  replies:
  - piece: Unsorted neighbor list
    note: A list can require a scan.
- key: new-case
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: A friendship graph has 9 undirected edges. How many neighbor entries in total?
  reference_answer: Each edge is listed at both ends.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
- key: another-trace
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: A map has a million stops and only two exits per stop. Which avoids reserving space for every
    possible pair?
  reference_answer: Lists store actual neighbors.
  difficulty: 2
  format: choice
  options:
  - text: A full matrix
    note: Lists store actual neighbors.
  - text: Adjacency lists
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: A five-vertex directed graph has seven arcs. How many entries across all outgoing lists?
  reference_answer: Each arc occurs once.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-graph-storage
  prompt: A simple undirected network has seven edges. How many neighbor entries are stored across all
    adjacency lists?
  answer: 14
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Each edge contributes two entries.
- key: another-decision
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: How many entries does a full matrix need for 12 stops including diagonal cells?
  reference_answer: There are twelve rows of twelve.
  difficulty: 2
  format: numeric
  answer: 144
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: A hiking network has 15 two-way paths and no loops. Count neighbor entries if both endpoints
    list each path.
  reference_answer: Each path contributes two entries.
  difficulty: 3
  format: numeric
  answer: 30
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-graph-storage
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A five-vertex directed graph has seven arcs. How many entries across all outgoing lists?
  reference_answer: Each arc occurs once.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{7}}
- key: reason
  concept: dsa-graph-storage
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which structure checks one named edge by reading a single indexed cell?
  reference_answer: A list can require a scan.
  difficulty: 3
  format: choice
  options:
  - text: Unsorted neighbor list
    note: A list can require a scan.
  - text: Matrix
    correct: true
- key: elsewhere
  concept: dsa-graph-storage
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A hiking network has 15 two-way paths and no loops. Count neighbor entries if both endpoints
    list each path.
  reference_answer: Each path contributes two entries.
  difficulty: 3
  format: numeric
  answer: 30
  tolerance: 0
- key: first
  concept: dsa-graph-storage
  kind: end_check
  stage: apply
  dimension: application
  prompt: A map has a million stops and only two exits per stop. Which avoids reserving space for every
    possible pair?
  reference_answer: Lists store actual neighbors.
  difficulty: 2
  format: choice
  options:
  - text: A full matrix
    note: Lists store actual neighbors.
  - text: Adjacency lists
    correct: true
- key: sequence
  concept: dsa-graph-storage
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Label three stops A, B, C
  - Record A to B and A to C
  - Read A’s row as [0, 1, 1]
  reference_answer: Label three stops A, B, C → Record A to B and A to C → Read A’s row as [0, 1, 1]
  difficulty: 2
  stage: apply
---

## Storing a graph: list or matrix {#prediction}
<!-- locator: Storing a graph: list or matrix -->
<!-- concept: dsa-graph-storage -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-graph-storage -->
<!-- short -->

A dense matrix reserves V² cells and gives direct edge tests. Lists take O(V + E) space and let you enumerate existing neighbors without scanning every vertex.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-graph-storage -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Add each endpoint to the other list. Either endpoint must be able to discover the link.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
How many adjacency entries would five two-way roads need?

## Storing a graph: list or matrix {#read}
<!-- locator: Full text -->

**A map has a million stops and only two exits per stop. Which avoids reserving space for every possible pair?** Lists store actual neighbors.

A dense matrix reserves V² cells and gives direct edge tests. Lists take O(V + E) space and let you enumerate existing neighbors without scanning every vertex.

1. Label three stops A, B, C
2. Record A to B and A to C
3. Read A’s row as [0, 1, 1]

**How many entries does a full matrix need for 12 stops including diagonal cells?** There are twelve rows of twelve.

Add each endpoint to the other list. Either endpoint must be able to discover the link.

**Which structure checks one named edge by reading a single indexed cell?** A list can require a scan.

### Compare the outcomes
Connect A and B on a two-way map with a third isolated stop C. Inspect each neighbor list.

1. Stop A → List B → 1 neighbor
2. Stop B → List A → 1 neighbor
3. Stop C → Empty list → 0 neighbors

**Watch for this mistake.** A search starting at B fails if only A lists the road. Store both directions for this representation.

**Think back.** How many adjacency entries would five two-way roads need?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
