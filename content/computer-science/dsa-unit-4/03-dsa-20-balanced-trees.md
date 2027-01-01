---
slug: dsa-20-balanced-trees
title: Balanced trees
objectives:
- A search tree grows only to the right. What happens to a lookup for the last key?
- Which check proves that rotations preserved the actual keys in order?
concepts:
- dsa-tree-balance
exercises:
- key: trace
  concept: dsa-tree-balance
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Insert 1, 2, 3 in order.
  items:
  - Insert 1, 2, 3 in order
  - Rotate left at 1
  - Read root 2 with children 1 and 3
  reference_answer: Insert 1, 2, 3 in order → Rotate left at 1 → Read root 2 with children 1 and 3
  difficulty: 2
- key: measure
  concept: dsa-tree-balance
  kind: check
  dimension: application
  format: numeric
  prompt: A node has subtree heights 5 and 2. What is their absolute difference?
  answer: 3
  tolerance: 0
  reference_answer: Three exceeds the AVL allowance of one.
  difficulty: 2
- key: repair
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Lookup depends on preserved search order.
  difficulty: 2
  format: fix
  lines:
  - A balanced tree limits height
  - Rotations change parent links while preserving the sorted sequence
  - Balance by swapping key values without checking order
  wrong: 2
  fix: Rotate links and verify the in-order traversal
  decoys:
  - Sort the leaves while keeping every link fixed
  replies:
  - piece: Sort the leaves while keeping every link fixed
    note: Lookup depends on preserved search order. Swap only the labels 1 and 2. The smaller key now
      sits on the right, so search can miss it.
- key: decision
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: Which check proves that rotations preserved the actual keys in order?
  reference_answer: A short tree can still lose a key.
  difficulty: 2
  format: blanks
  text: My decision is {{Compare both in-order sequences}}.
  decoys:
  - Compare only heights
  replies:
  - piece: Compare only heights
    note: A short tree can still lose a key.
- key: new-case
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: A perfect binary tree holds 15 files. How many edges on a longest root path?
  reference_answer: Levels hold 1, 2, 4 and 8 nodes.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: another-trace
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: A search tree grows only to the right. What happens to a lookup for the last key?
  reference_answer: There is no substantial opposite branch to discard.
  difficulty: 2
  format: choice
  options:
  - text: It skips half at each step
    note: There is no substantial opposite branch to discard.
  - text: It visits every node
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: One branch has height 6. What is the smallest opposite height allowed by AVL balance?
  reference_answer: The difference may be at most one.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-tree-balance
  prompt: A tree has six keys on a single right chain. How many nodes does a search from the root to the
    maximum visit?
  answer: 6
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Every right link must be followed.
- key: another-decision
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: A node has subtree heights 5 and 2. What is their absolute difference?
  reference_answer: Three exceeds the AVL allowance of one.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-tree-balance
  kind: check
  dimension: application
  prompt: An AVL node has child heights 2 and 5. If only the shorter side grows, how much additional height
    is needed to meet the local rule?
  reference_answer: The short side must reach at least four.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-tree-balance
  kind: end_check
  stage: recall
  dimension: recall
  prompt: One branch has height 6. What is the smallest opposite height allowed by AVL balance?
  reference_answer: The difference may be at most one.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: dsa-tree-balance
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which check proves that rotations preserved the actual keys in order?
  reference_answer: A short tree can still lose a key.
  difficulty: 3
  format: choice
  options:
  - text: Compare only heights
    note: A short tree can still lose a key.
  - text: Compare both in-order sequences
    correct: true
- key: elsewhere
  concept: dsa-tree-balance
  kind: end_check
  stage: transfer
  dimension: application
  prompt: An AVL node has child heights 2 and 5. If only the shorter side grows, how much additional height
    is needed to meet the local rule?
  reference_answer: The short side must reach at least four.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: dsa-tree-balance
  kind: end_check
  stage: apply
  dimension: application
  prompt: A search tree grows only to the right. What happens to a lookup for the last key?
  reference_answer: There is no substantial opposite branch to discard.
  difficulty: 2
  format: choice
  options:
  - text: It skips half at each step
    note: There is no substantial opposite branch to discard.
  - text: It visits every node
    correct: true
- key: sequence
  concept: dsa-tree-balance
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Insert 1, 2, 3 in order
  - Rotate left at 1
  - Read root 2 with children 1 and 3
  reference_answer: Insert 1, 2, 3 in order → Rotate left at 1 → Read root 2 with children 1 and 3
  difficulty: 2
  stage: apply
---

## Balanced trees {#prediction}
<!-- locator: Balanced trees -->
<!-- concept: dsa-tree-balance -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-tree-balance -->
<!-- short -->

A balanced tree limits height. An AVL tree keeps the two child heights within one at every node. Rotations change parent links while preserving the sorted sequence.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-tree-balance -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Rotate links and verify the in-order traversal. Lookup depends on preserved search order.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What must remain unchanged after every rotation?

## Balanced trees {#read}
<!-- locator: Full text -->

**A search tree grows only to the right. What happens to a lookup for the last key?** There is no substantial opposite branch to discard.

A balanced tree limits height. An AVL tree keeps the two child heights within one at every node. Rotations change parent links while preserving the sorted sequence.

1. Insert 1, 2, 3 in order
2. Rotate left at 1
3. Read root 2 with children 1 and 3

**A node has subtree heights 5 and 2. What is their absolute difference?** Three exceeds the AVL allowance of one.

Rotate links and verify the in-order traversal. Lookup depends on preserved search order.

**Which check proves that rotations preserved the actual keys in order?** A short tree can still lose a key.

### Compare the outcomes
Insert 1, 2, 3 into a search tree. Watch the path to 3 and the sorted order.

1. Before → 1 then 2 then 3 → 2 edges
2. Rotate left → 2 becomes root → 1 left, 3 right
3. After → 2 then 3 → 1 edge

**Watch for this mistake.** Swap only the labels 1 and 2. The smaller key now sits on the right, so search can miss it.

**Think back.** What must remain unchanged after every rotation?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
