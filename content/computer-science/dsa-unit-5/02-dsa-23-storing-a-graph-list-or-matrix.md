---
slug: dsa-23-storing-a-graph-list-or-matrix
title: 'Storing a graph: list or matrix'
objectives:
- A map has a million stops and only two exits per stop. Which avoids reserving space for every possible pair?
- Which structure checks one named edge by reading a single indexed cell?
concepts:
- dsa-graph-storage
exercises:
- key: trace
  concept: dsa-graph-storage
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: Either endpoint must be able to discover the link.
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
  prompt: A map has a million stops and only two exits per stop. Which avoids reserving space for every possible
    pair?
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
  concept: dsa-graph-storage
  kind: check
  dimension: application
  prompt: Which structure checks one named edge by reading a single indexed cell?
  reference_answer: A list can require a scan.
  difficulty: 2
  format: choice
  options:
  - text: Unsorted neighbor list
    note: A list can require a scan.
  - text: Matrix
    correct: true
  case_of: repair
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
  prompt: A map has a million stops and only two exits per stop. Which avoids reserving space for every possible
    pair?
  reference_answer: Lists store actual neighbors.
  difficulty: 2
  format: choice
  options:
  - text: A full matrix
    note: Lists store actual neighbors.
  - text: Adjacency lists
    correct: true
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
  prompt: A friendship graph has 9 undirected edges. How many neighbor entries in total?
  reference_answer: Each edge is listed at both ends.
  difficulty: 3
  format: numeric
  answer: 18
  tolerance: 0
- key: first
  concept: dsa-graph-storage
  kind: end_check
  stage: apply
  dimension: application
  prompt: A map has a million stops and only two exits per stop. Which avoids reserving space for every possible
    pair?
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
  prompt: Reconstruct the worked example from its starting state to its result.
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

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-graph-storage -->
<!-- short -->

A dense matrix reserves V² cells and gives direct edge tests. Lists take O(V + E) space and let you enumerate existing neighbors without scanning every vertex.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-graph-storage -->
<!-- short -->

**A map has a million stops and only two exits per stop. Which avoids reserving space for every possible pair?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Add each endpoint to the other list. Either endpoint must be able to discover the link.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
A list can require a scan.

**Check your result.** A friendship graph has 9 undirected edges. How many neighbor entries in total? 18. Each edge is listed at both ends.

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

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
