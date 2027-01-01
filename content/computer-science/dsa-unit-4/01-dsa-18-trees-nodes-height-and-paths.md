---
slug: dsa-18-trees-nodes-height-and-paths
title: 'Trees: nodes, height and paths'
objectives:
- A warehouse hierarchy has one root and each other node has one parent. Can two different simple paths
  join the same two nodes?
- Which node has no children?
concepts:
- dsa-tree-paths
exercises:
- key: trace
  concept: dsa-tree-paths
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Begin at depot depth 0.
  items:
  - Begin at depot depth 0
  - Follow one edge to aisle depth 1
  - Follow another to shelf depth 2
  reference_answer: Begin at depot depth 0 → Follow one edge to aisle depth 1 → Follow another to shelf
    depth 2
  difficulty: 2
- key: measure
  concept: dsa-tree-paths
  kind: check
  dimension: application
  format: numeric
  prompt: A root has two children. One child has three leaves. What is the height in edges?
  answer: 2
  tolerance: 0
  reference_answer: A longest path from the root visits three nodes.
  difficulty: 2
- key: repair
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Adding siblings can increase size without changing height.
  difficulty: 2
  format: fix
  lines:
  - Use the total node count as height
  - A tree is a connected graph without cycles
  - A single root has height zero
  wrong: 0
  fix: Count edges along the deepest root path
  decoys:
  - Count every branch in the tree
  replies:
  - piece: Count every branch in the tree
    note: Adding siblings can increase size without changing height. Add ten folders beside the first.
      The deepest path still crosses two edges.
- key: decision
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: Which node has no children?
  reference_answer: A root may have many children.
  difficulty: 2
  format: blanks
  text: My decision is {{A leaf}}.
  decoys:
  - Every root
  replies:
  - piece: Every root
    note: A root may have many children.
- key: new-case
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A directory tree has 19 folders including its root. How many parent links?
  reference_answer: Every folder except the root has one parent.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
- key: another-trace
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A warehouse hierarchy has one root and each other node has one parent. Can two different simple
    paths join the same two nodes?
  reference_answer: Two routes would create a cycle.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Two routes would create a cycle.
  - text: 'No'
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A single root has five children and no grandchildren. Height in edges?
  reference_answer: Every leaf is one edge away.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-tree-paths
  prompt: A root has six children and no grandchildren. What is the height in edges?
  answer: 1
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Each leaf is one step from the root.
- key: another-decision
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A root has two children. One child has three leaves. What is the height in edges?
  reference_answer: A longest path from the root visits three nodes.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-tree-paths
  kind: check
  dimension: application
  prompt: A family tree contains a great-grandparent, grandparent, parent and child on one path. How many
    edges from first to last?
  reference_answer: Each change of generation is one edge.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-tree-paths
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A single root has five children and no grandchildren. Height in edges?
  reference_answer: Every leaf is one edge away.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: dsa-tree-paths
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which node has no children?
  reference_answer: A root may have many children.
  difficulty: 3
  format: choice
  options:
  - text: Every root
    note: A root may have many children.
  - text: A leaf
    correct: true
- key: elsewhere
  concept: dsa-tree-paths
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A family tree contains a great-grandparent, grandparent, parent and child on one path. How many
    edges from first to last?
  reference_answer: Each change of generation is one edge.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: dsa-tree-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: A warehouse hierarchy has one root and each other node has one parent. Can two different simple
    paths join the same two nodes?
  reference_answer: Two routes would create a cycle.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Two routes would create a cycle.
  - text: 'No'
    correct: true
- key: sequence
  concept: dsa-tree-paths
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Begin at depot depth 0
  - Follow one edge to aisle depth 1
  - Follow another to shelf depth 2
  reference_answer: Begin at depot depth 0 → Follow one edge to aisle depth 1 → Follow another to shelf
    depth 2
  difficulty: 2
  stage: apply
---

## Trees: nodes, height and paths {#prediction}
<!-- locator: Trees: nodes, height and paths -->
<!-- concept: dsa-tree-paths -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-tree-paths -->
<!-- short -->

A tree is a connected graph without cycles. Depth counts edges from the root. Height is the largest such depth. A single root has height zero.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-tree-paths -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Count edges along the deepest root path. Adding siblings can increase size without changing height.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
How do the node count and edge count differ along one path?

## Trees: nodes, height and paths {#read}
<!-- locator: Full text -->

**A warehouse hierarchy has one root and each other node has one parent. Can two different simple paths join the same two nodes?** Two routes would create a cycle.

A tree is a connected graph without cycles. Depth counts edges from the root. Height is the largest such depth. A single root has height zero.

1. Begin at depot depth 0
2. Follow one edge to aisle depth 1
3. Follow another to shelf depth 2

**A root has two children. One child has three leaves. What is the height in edges?** A longest path from the root visits three nodes.

Count edges along the deepest root path. Adding siblings can increase size without changing height.

**Which node has no children?** A root may have many children.

### Compare the outcomes
Count depth in edges down a filing tree. Does adding a sibling change the depth?

1. Cabinet → Start here → Depth 0
2. Drawer → One edge → Depth 1
3. Folder → Two edges → Depth 2

**Watch for this mistake.** Add ten folders beside the first. The deepest path still crosses two edges.

**Think back.** How do the node count and edge count differ along one path?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
