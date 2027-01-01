---
slug: dsa-19-binary-search-trees
title: Binary search trees
objectives:
- At key 20, where can key 13 still be in a search tree with distinct keys?
- What does an in-order walk produce here?
concepts:
- binary-search-trees
exercises:
- key: trace
  concept: binary-search-trees
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Compare 17 with root 20
  - Move left to 10
  - Move right to 17
  reference_answer: Compare 17 with root 20 → Move left to 10 → Move right to 17
  difficulty: 2
- key: measure
  concept: binary-search-trees
  kind: check
  dimension: application
  format: numeric
  prompt: Insert 8, 4, 6 and 5 into an empty ordinary search tree. How many comparisons find 5 including its
    match?
  answer: 4
  tolerance: 0
  reference_answer: Visit 8, 4, 6 and 5.
  difficulty: 2
- key: repair
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A local comparison misses the root bound.
  difficulty: 2
  format: fix
  lines:
  - For each node all left descendants must be smaller and all right descendants larger
  - Allow 25 as the right child of 10 inside 20’s left subtree
  - A lookup visits at most height plus one nodes
  wrong: 1
  fix: Keep every key in that subtree below 20
  decoys:
  - Check only the parent when validating a descendant
  replies:
  - piece: Check only the parent when validating a descendant
    note: A local comparison misses the root bound.
- key: decision
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: What does an in-order walk produce here?
  reference_answer: Left, node, right respects every subtree bound.
  difficulty: 2
  format: blanks
  text: My decision is {{Increasing keys}}.
  decoys:
  - Insertion order in all cases
  replies:
  - piece: Insertion order in all cases
    note: Left, node, right respects every subtree bound.
- key: new-case
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: A catalog root is 40. Its left child is 18. What is the largest integer allowed as the right child
    of 18?
  reference_answer: It has to stay strictly below 40.
  difficulty: 2
  format: numeric
  answer: 39
  tolerance: 0
- key: another-trace
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: At key 20, where can key 13 still be in a search tree with distinct keys?
  reference_answer: Everything on the right exceeds twenty.
  difficulty: 2
  format: choice
  options:
  - text: Right subtree
    note: Everything on the right exceeds twenty.
  - text: Left subtree
    correct: true
  case_of: trace
- key: another-measure
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: Search 14 under root 12 with right child 14. How many keys are inspected?
  reference_answer: Visit root and child.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: What does an in-order walk produce here?
  reference_answer: Left, node, right respects every subtree bound.
  difficulty: 2
  format: choice
  options:
  - text: Insertion order in all cases
    note: Left, node, right respects every subtree bound.
  - text: Increasing keys
    correct: true
  case_of: repair
- key: another-decision
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: Insert 8, 4, 6 and 5 into an empty ordinary search tree. How many comparisons find 5 including its
    match?
  reference_answer: Visit 8, 4, 6 and 5.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: binary-search-trees
  kind: check
  dimension: application
  prompt: At key 20, where can key 13 still be in a search tree with distinct keys?
  reference_answer: Everything on the right exceeds twenty.
  difficulty: 2
  format: choice
  options:
  - text: Right subtree
    note: Everything on the right exceeds twenty.
  - text: Left subtree
    correct: true
  case_of: new-case
- key: count
  concept: binary-search-trees
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Search 14 under root 12 with right child 14. How many keys are inspected?
  reference_answer: Visit root and child.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: binary-search-trees
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What does an in-order walk produce here?
  reference_answer: Left, node, right respects every subtree bound.
  difficulty: 3
  format: choice
  options:
  - text: Insertion order in all cases
    note: Left, node, right respects every subtree bound.
  - text: Increasing keys
    correct: true
- key: elsewhere
  concept: binary-search-trees
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A catalog root is 40. Its left child is 18. What is the largest integer allowed as the right child
    of 18?
  reference_answer: It has to stay strictly below 40.
  difficulty: 3
  format: numeric
  answer: 39
  tolerance: 0
- key: first
  concept: binary-search-trees
  kind: end_check
  stage: apply
  dimension: application
  prompt: At key 20, where can key 13 still be in a search tree with distinct keys?
  reference_answer: Everything on the right exceeds twenty.
  difficulty: 2
  format: choice
  options:
  - text: Right subtree
    note: Everything on the right exceeds twenty.
  - text: Left subtree
    correct: true
- key: sequence
  concept: binary-search-trees
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Compare 17 with root 20
  - Move left to 10
  - Move right to 17
  reference_answer: Compare 17 with root 20 → Move left to 10 → Move right to 17
  difficulty: 2
  stage: apply
---

## Binary search trees {#prediction}
<!-- locator: Binary search trees -->
<!-- concept: binary-search-trees -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: binary-search-trees -->
<!-- short -->

For each node all left descendants must be smaller and all right descendants larger. Carry every ancestor bound as you descend. A lookup visits at most height plus one nodes.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: binary-search-trees -->
<!-- short -->

**At key 20, where can key 13 still be in a search tree with distinct keys?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Keep every key in that subtree below 20. A local comparison misses the root bound.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Left, node, right respects every subtree bound.

**Check your result.** A catalog root is 40. Its left child is 18. What is the largest integer allowed as the right child of 18? 39. It has to stay strictly below 40.

## Binary search trees {#read}
<!-- locator: Full text -->

**At key 20, where can key 13 still be in a search tree with distinct keys?** Everything on the right exceeds twenty.

For each node all left descendants must be smaller and all right descendants larger. Carry every ancestor bound as you descend. A lookup visits at most height plus one nodes.

1. Compare 17 with root 20
2. Move left to 10
3. Move right to 17

**Insert 8, 4, 6 and 5 into an empty ordinary search tree. How many comparisons find 5 including its match?** Visit 8, 4, 6 and 5.

Keep every key in that subtree below 20. A local comparison misses the root bound.

**What does an in-order walk produce here?** Left, node, right respects every subtree bound.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
